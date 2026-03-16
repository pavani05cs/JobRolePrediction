# Job Role Prediction System

A professional Machine Learning web application that predicts suitable job roles based on user inputs such as Degree, Specialization, and Years of Experience.

## Features

- **Modern Dashboard UI**: Clean, responsive design with light theme
- **Interactive Prediction Form**: User-friendly input fields with validation
- **Real-time Predictions**: Instant job role predictions using ML model
- **Data Visualization**: Dynamic bar chart showing job role distribution
- **Confusion Matrix**: Model performance evaluation display
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Python Flask
- **Visualization**: Chart.js
- **ML Framework**: Scikit-learn
- **Styling**: Modern CSS with custom properties

## Project Structure

```
job_prediction_app/
│── app.py                 # Flask backend application
│── model.pkl              # Trained ML model (placeholder)
│── requirements.txt       # Python dependencies
│── README.md             # Project documentation
│── static/               # Static assets
│   ├── style.css        # Modern dashboard styling
│   ├── script.js        # Interactive JavaScript
│   └── confusion_matrix.png  # Model evaluation visualization
│── templates/            # HTML templates
│   └── index.html       # Main dashboard page
```

## Installation and Setup

1. **Clone or download the project**
2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Add your trained model**:
   - Place your trained `.pkl` file in the root directory as `model.pkl`
   - Ensure the model was trained with the same features (Degree, Specialization, Experience)

4. **Add confusion matrix image** (optional):
   - Place your confusion matrix visualization as `static/confusion_matrix.png`

5. **Run the application**:
   ```bash
   python app.py
   ```

6. **Access the dashboard**:
   - Open your browser and go to `http://localhost:5000`

## Usage

1. **Select your Degree** from the dropdown menu
2. **Choose your Specialization**
3. **Enter your Years of Experience**
4. **Click "Predict Job Role"** to get your prediction
5. **View the results** in the highlighted result box
6. **Explore the visualization** to see job role distribution

## API Endpoints

- `GET /` - Main dashboard page
- `POST /predict` - Make job role predictions
- `GET /get_distribution` - Get job distribution data for charts
- `GET /get_model_info` - Get model information and available options

## Model Integration

The application expects a trained model that can handle three input features:
1. **Degree** (encoded as integer)
2. **Specialization** (encoded as integer)  
3. **Years of Experience** (float)

The model should output a job role prediction that can be decoded back to a human-readable label.

## Customization

### Adding New Degrees or Specializations
Update the `degree_encoder` and `specialization_encoder` in `app.py` to include your specific categories.

### Modifying the UI
- **Colors**: Modify CSS variables in `static/style.css`
- **Layout**: Adjust grid layouts and responsive breakpoints
- **Animations**: Update transitions and keyframes

### Model Updates
Replace the dummy model in `app.py` with your actual trained model:
```python
model = pickle.load(open('your_model.pkl', 'rb'))
```

## Features in Detail

### Prediction Interface
- **Input Validation**: Ensures all fields are filled correctly
- **Loading States**: Visual feedback during prediction processing
- **Error Handling**: Graceful error messages for invalid inputs
- **Smooth Animations**: Enhanced user experience with transitions

### Data Visualization
- **Interactive Charts**: Hover effects and tooltips
- **Responsive Design**: Adapts to different screen sizes
- **Color Coding**: Consistent color scheme throughout
- **Professional Styling**: Modern card-based layout

### Performance
- **Optimized Loading**: Efficient asset loading
- **Smooth Transitions**: Hardware-accelerated animations
- **Mobile Responsive**: Touch-friendly interface
- **Cross-browser Compatible**: Works on all modern browsers

## Troubleshooting

### Common Issues

1. **Model not loading**: Ensure `model.pkl` exists in the root directory
2. **Chart not displaying**: Check Chart.js CDN connection
3. **Styles not applying**: Verify CSS file path in HTML
4. **Predictions failing**: Check model input format compatibility

### Debug Mode
The application runs in debug mode by default. Check the console for detailed error messages.

## License

This project is for educational and demonstration purposes.

## Contributing

Feel free to enhance the application with additional features:
- User authentication
- Prediction history
- Export functionality
- Advanced visualizations
- Model comparison tools

---

**Note**: This is a demonstration application. For production use, implement proper security measures, error handling, and performance optimizations.
