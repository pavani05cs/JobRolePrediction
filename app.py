from flask import Flask, render_template, request, jsonify
import pickle
import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder

app = Flask(__name__)

# Load the trained model (placeholder - in real scenario, this would be your actual .pkl file)
try:
    model = pickle.load(open('model.pkl', 'rb'))
    print("Model loaded successfully")
except FileNotFoundError:
    print("Model file not found. Using dummy model for demonstration.")
    # Create a dummy model for demonstration
    from sklearn.ensemble import RandomForestClassifier
    model = RandomForestClassifier(n_estimators=10, random_state=42)
    # Train with dummy data
    dummy_X = np.array([[1, 1, 2], [2, 2, 5], [3, 3, 8], [4, 4, 3], [5, 5, 6], [6, 6, 4]])
    dummy_y = np.array([0, 1, 2, 3, 4, 5])  # Different job roles
    model.fit(dummy_X, dummy_y)

# Create encoders (these would be saved with your model in real scenario)
degree_encoder = LabelEncoder()
degree_encoder.fit(['B.Tech', 'B.Sc', 'B.Com', 'M.Tech', 'MBA', 'MCA'])

specialization_encoder = LabelEncoder()
specialization_encoder.fit(['Computer Science', 'Mechanical', 'Commerce', 'AI & ML', 'Finance', 'Data Science', 'Electronics', 'Civil'])

job_role_encoder = LabelEncoder()
job_role_encoder.fit(['Data Scientist', 'Data Analyst', 'AI Engineer', 'Software Developer', 'Accountant', 'Business Analyst', 'Mechanical Engineer', 'Civil Engineer'])

# Sample data for demonstration
job_distribution = {
    'Data Scientist': 25,
    'Data Analyst': 20,
    'AI Engineer': 15,
    'Software Developer': 30,
    'Accountant': 18,
    'Business Analyst': 22,
    'Mechanical Engineer': 12,
    'Civil Engineer': 10
}

@app.route('/')
def index():
    return render_template('index-dark.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Get data from request
        data = request.get_json()
        
        degree = data['degree']
        specialization = data['specialization']
        experience = float(data['experience'])
        
        # Encode the input data
        degree_encoded = degree_encoder.transform([degree])[0]
        specialization_encoded = specialization_encoder.transform([specialization])[0]
        
        # Prepare input for prediction
        input_data = np.array([[degree_encoded, specialization_encoded, experience]])
        
        # Make prediction
        prediction = model.predict(input_data)[0]
        
        # Decode the prediction
        predicted_job = job_role_encoder.inverse_transform([prediction])[0]
        
        return jsonify({
            'success': True,
            'predicted_job': predicted_job
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        })

@app.route('/get_distribution')
def get_distribution():
    return jsonify(job_distribution)

@app.route('/get_model_info')
def get_model_info():
    return jsonify({
        'accuracy': 92.5,  # Placeholder accuracy
        'degrees': list(degree_encoder.classes_),
        'specializations': list(specialization_encoder.classes_)
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
