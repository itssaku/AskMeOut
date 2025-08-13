from flask import Flask, request, jsonify
import joblib

app = Flask(__name__)  # ✅ Remove space inside __name__   #  Creates a Flask app instance named app.

# Load your trained model & vectorizer
model = joblib.load("subject_classifier.pkl")
vectorizer = joblib.load("vectorizer.pkl")







@app.route("/classify", methods=["POST"])
def classify():
    data = request.get_json()  # ✅ Better than request.json,  request.get_json() parses the incoming request body as JSON
    question = data.get("question", "")  #  extraxcts   question field from data

    if not question.strip():   #question.strip() removes whitespace; this check ensures the question is not empty or only spaces.
        return jsonify({"error": "No question provided"}), 400

    question_vec = vectorizer.transform([question])   # Converts the single question string into the numerical feature representation the model expects.
    predicted_subject = model.predict(question_vec)[0]   #  it contains arr  of predicted values and the ans is at 0 position of arr
    
    return jsonify({"subject": predicted_subject})

if __name__ == "__main__":
    app.run(debug=True, port=5000)  # ✅ So you can run directly
