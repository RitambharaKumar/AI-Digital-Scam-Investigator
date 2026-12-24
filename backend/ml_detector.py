
import joblib
from pathlib import Path

# Load trained model
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "spam_classifier.joblib"

model = joblib.load(MODEL_PATH)


def predict_message(message):

    prediction = model.predict([message])[0]

    probabilities = model.predict_proba([message])[0]

    # Classes: 0 = Ham, 1 = Spam
    spam_index = list(model.classes_).index(1)

    spam_probability = probabilities[spam_index] * 100

    result = "Spam" if prediction == 1 else "Ham"

    return {
        "prediction": result,
        "spam_probability": round(
            float(spam_probability), 2
        )
    }
