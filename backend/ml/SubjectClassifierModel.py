import pandas as pd
import pickle
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import accuracy_score, classification_report

# 1. Load dataset
df = pd.read_csv("subjects-questions.csv")

# 2. Split data
X_train, X_test, y_train, y_test = train_test_split(
    df['eng'], df['Subject'], test_size=0.2, random_state=42   
)

#df['eng'] → the column containing the input text (questions).

#df['Subject'] → the column containing the label (subject category).

#test_size=0.2 → 20% of the data is set aside for testing; 80% for training.

#random_state=42 → ensures the split is the same every time (for reproducibility).



# 3. Convert text to numerical features (TF-IDF)
vectorizer = TfidfVectorizer()
X_train_tfidf = vectorizer.fit_transform(X_train)
X_test_tfidf = vectorizer.transform(X_test)


#It’s essential because machine learning models can’t understand raw text — they work only with numbers — and TF-IDF turns text into a numerical form while also capturing meaning and importance.

# 4. Train Naive Bayes
nb_model = MultinomialNB()
nb_model.fit(X_train_tfidf, y_train)

# 5. Predictions
y_pred = nb_model.predict(X_test_tfidf)

# 6. Evaluation
print("Accuracy:", accuracy_score(y_test, y_pred))
print(classification_report(y_test, y_pred))

# 7. Save model & vectorizer as .pkl files
with open("subject_classifier.pkl", "wb") as f:
    pickle.dump(nb_model, f)

with open("vectorizer.pkl", "wb") as f:
    pickle.dump(vectorizer, f)
    
#pickle.dump() saves the trained model and vectorizer objects into .pkl files.

print("✅ Model and vectorizer saved as model.pkl & vectorizer.pkl")

"""
# Naive Bayes Theorem : working and why we choose it




##  Vectorization :


  `vectorizer = TfidfVectorizer()`

This line **creates** a TF-IDF (Term Frequency–Inverse Document Frequency) vectorizer object from scikit-learn.
It doesn’t yet process any data — it’s just preparing a tool that will later **learn your vocabulary from the training text** and convert that text into numbers.

---

### What TF-IDF is really doing

Imagine you have a sentence like:

> `"The sky is blue"`

To train a machine learning model, we need **numbers**, not raw words. TF-IDF turns each document into a vector of numbers that represent how important each word is in that document, **relative** to all documents in your dataset.

---

#### Step 1 — **Tokenization** (splitting text into words)

* Breaks each document into words ("tokens")
  Example: `"The sky is blue"` → `["the", "sky", "is", "blue"]`

#### Step 2 — **Term Frequency (TF)**

* Measures how often a word appears in a document.
* Formula:

  $$
  TF(word) = \frac{\text{Number of times word appears in document}}{\text{Total words in document}}
  $$

Example: In `"The sky is blue"`,
`TF("blue") = 1/4 = 0.25`

#### Step 3 — **Inverse Document Frequency (IDF)**

* Measures how **unique** a word is across all documents.
* Common words like `"the"`, `"is"` appear everywhere → low IDF score.
* Rare words like `"photosynthesis"` appear rarely → high IDF score.
* Formula:

  $$
  IDF(word) = \log\left(\frac{\text{Total number of documents}}{\text{Number of documents containing the word}}\right)
  $$

#### Step 4 — **Multiply TF × IDF**

* Final TF-IDF score for each word = **importance in this document × uniqueness across all documents**.

---

So,
`TfidfVectorizer()` sets up an object that will:

1. Learn the vocabulary from your training text.
2. Compute IDF values for each word.
3. Later, convert any input text into a **TF-IDF vector** so your model can work with it.

---

If you want, I can give you a **tiny hands-on example** with a few short sentences so you can see the exact numbers TF-IDF generates. Would you like me to?



Why vectorizaation ?


It’s **essential** because machine learning models can’t understand raw text — they work only with **numbers** — and TF-IDF turns text into a numerical form **while also capturing meaning and importance**.

Here’s why TF-IDF is valuable compared to just raw counts:

---

### 1️⃣ Models need numbers, not words

* A Naive Bayes model (or most ML algorithms) can’t process `"physics"` or `"photosynthesis"` directly.
* TF-IDF maps these words to numerical features based on their significance.

---

### 2️⃣ It reduces the impact of common, uninformative words

* Words like `"the"`, `"is"`, `"and"` appear in almost every document.
* If we just counted words (Bag of Words), these common terms would dominate the features.
* **IDF** part of TF-IDF lowers their weight because they appear everywhere and carry little meaning for classification.

---

### 3️⃣ It highlights unique, discriminative words

* If `"kinematics"` appears mostly in **Physics** questions and `"oxidation"` appears in **Chemistry**,
  TF-IDF will give these words **higher weights**, helping the model separate the classes better.

---

### 4️⃣ Keeps features comparable across documents of different lengths

* A 5-word question and a 50-word question won’t be unfairly compared — TF-IDF normalizes word importance instead of just counting raw occurrences.

---

### 5️⃣ Well-suited for text classification

* Naive Bayes, SVM, Logistic Regression, etc., work much better when given TF-IDF vectors instead of raw counts, because the features are more **balanced and meaningful**.

---

**In short:**
TF-IDF is essential here because it transforms raw questions into a **meaningful, scaled numeric representation** that lets your model figure out which words best identify each subject — while ignoring noise.

---

If you want, I can show you **a quick side-by-side** of what your question looks like in **Bag of Words vs TF-IDF** so you can see why TF-IDF is better.



  """