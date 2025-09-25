# model_utils.py
import torch
import torchvision.transforms as T
from PIL import Image
import numpy as np
from segmentation_models_pytorch import Unet

DEVICE = "cuda" if torch.cuda.is_available() else "cpu"

# Load segmentation model (3 classes = drought, nutrient, waterlogging)
def load_model(checkpoint_path, num_classes=3):
    model = Unet(encoder_name="resnet34", in_channels=3, classes=num_classes)
    model.load_state_dict(torch.load(checkpoint_path, map_location=DEVICE))
    model.to(DEVICE)
    model.eval()
    return model

# Preprocessing (must match training)
transform = T.Compose([
    T.Resize((512,512)),
    T.ToTensor(),
])

# Inference → mask per stress type
def run_inference(model, img_np):
    img = Image.fromarray(img_np)
    x = transform(img).unsqueeze(0).to(DEVICE)   # [1,3,H,W]

    with torch.no_grad():
        y = model(x)             # [1,C,H,W]
        y = torch.softmax(y, dim=1)  # probs per class

    masks = y.squeeze(0).cpu().numpy()  # (C,H,W)
    return masks  # one channel per class
