import pickle
import sys
import json
import os
import easyocr
import numpy as np
import requests
from io import BytesIO
from PIL import Image
import io 

# Load model & vectorizer once
with open("subject_classifier.pkl", "rb") as f:
    nb_model = pickle.load(f)

with open("vectorizer.pkl", "rb") as f:
    vectorizer = pickle.load(f)
    
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')   # consoleprinting becomes proper no err  is throen

# 🔹 Load EasyOCR model once at startup
print("Loading EasyOCR model... (only once)", file=sys.stderr)  # <-- goes to stderr, not stdout
ocr_reader = easyocr.Reader(['en'], verbose=False)
print("EasyOCR model loaded.", file=sys.stderr)  # <-- also stderr

def predict_subject(question):
    vector = vectorizer.transform([question])
    prediction = nb_model.predict(vector)[0]
    return prediction

# Extract text from image
def extract_text_from_image(image_path):
    results = ocr_reader.readtext(image_path, detail=0)
    return " ".join(results)



def startsWithHttp(url):
    url = url.lower()
    return url.startswith("http://") or url.startswith("https://")

def preprocess_image(img):
    # Resize image to max width 800 (maintain aspect ratio)
    max_width = 800
    w_percent = (max_width / float(img.size[0]))
    h_size = int((float(img.size[1]) * float(w_percent)))
    img = img.resize((max_width, h_size), Image.Resampling.LANCZOS)


    # Convert to grayscale
    img = img.convert('L')

    # Optional: increase contrast, apply thresholding here if needed

    return img


if __name__ == "__main__":
    input_arg = sys.argv[1]  # Gets the first command-line argument after the script name.
    # Example: python script.py "Hello world" → input_arg = "Hello world"

    print(f"Input argument: {input_arg}", file=sys.stderr)
    print(f"Is file? {os.path.isfile(input_arg)}", file=sys.stderr)

    if startsWithHttp(input_arg):
        # Download image using requests  
        response = requests.get(input_arg)
        response.raise_for_status()  # Raise error if download failed
        img = Image.open(BytesIO(response.content)).convert('RGB')
        # Preprocess image to reduce size and convert to grayscale  to reduce latency 
        img = preprocess_image(img)
        img_np = np.array(img)  # Convert PIL image to numpy array
        text = extract_text_from_image(img_np)
        sys.stdout.write(json.dumps({
            "extracted_text": text
        }))

        
    elif os.path.isfile(input_arg):
        # If it's a local file path, pass the path directly
        text = extract_text_from_image(input_arg)
        sys.stdout.write(json.dumps({
            "extracted_text": text
        }))
    else:
        # Else treat it as plain text
        subject = predict_subject(input_arg)
        sys.stdout.write(json.dumps({
            "subject": subject
        }))

    sys.stdout.flush()

    '''
    
     sys.stdout.write(json.dumps({
            "extracted_text": text
        })):
    Creates a dictionary with one key: "extracted_text" and sets its value to the variable text.

json.dumps() converts that dictionary into a JSON string (e.g., {"extracted_text": "Some text here"}).

sys.stdout.write() writes this JSON string to standard output so that another process (like Node.js) can read the result from this Python script.

'''
'''

How ocr  works internally ?

1. Image Preprocessing 🖼️
Goal: Make the text in the image as clear as possible before recognition.
Steps:

Grayscale conversion → remove color information (less noise).

Noise removal → blurring, thresholding, or morphology to clean up the background.

Binarization → turn the image into pure black & white to make letters stand out.

Deskewing → fix tilted or rotated text.

Resizing/normalization → make letters consistent in size.

Example:
From a photo with shadows → clean, high-contrast text.

2. Text Detection (Where is the text?) 🔍
The OCR model first needs to find where the letters/words are in the image.
Techniques:

Classical → contour detection, connected component analysis.

Deep learning → models like CRAFT, EAST that detect bounding boxes around text regions.

The output is coordinates of text areas.


Learn detail of OCR -Deep learning


'''