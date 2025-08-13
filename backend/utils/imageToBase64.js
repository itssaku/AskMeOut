//convert image to base-64 form  so  that we can send to gemini
export default function convertImageToBase64(imageFile) {
  return new Promise((resolve, reject) => {
    if (!(imageFile instanceof Blob)) {
      return reject(new Error("The provided file is not a Blob or File object"));
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      resolve(reader.result);
    };
    reader.onerror = reject;

    reader.readAsDataURL(imageFile);
  });
}


//Base64 is a way to encode binary data (like images) into a text string made up of ASCII characters (letters, numbers, +, /, and =).