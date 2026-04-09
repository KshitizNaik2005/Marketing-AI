from flask import Flask, request, jsonify
from model import predict_best_time, predict_engagement_score

app = Flask(__name__)

@app.route('/predict-time', methods=['POST'])
def predict_time():
    """
    Predict the best time to post for each platform based on historical posts.
    Expects JSON: {"posts": [{"platform": "Instagram", "timestamp": "2026-04-01T18:00:00"}, ...]}
    Returns: {"best_times": {"Instagram": "18:00", "Facebook": "20:00", ...}}
    """
    try:
        data = request.get_json()
        if not data or 'posts' not in data:
            return jsonify({"error": "Missing 'posts' in request"}), 400

        posts = data['posts']
        if not isinstance(posts, list):
            return jsonify({"error": "'posts' must be a list"}), 400

        best_times = predict_best_time(posts)
        return jsonify({"best_times": best_times})

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/predict-engagement', methods=['POST'])
def predict_engagement():
    """
    Predict engagement score for a given platform and hour.
    Expects JSON: {"platform": "Instagram", "hour": 18}
    Returns: {"engagement_score": 82}
    """
    try:
        data = request.get_json()
        if not data or 'platform' not in data or 'hour' not in data:
            return jsonify({"error": "Missing 'platform' or 'hour' in request"}), 400

        platform = data['platform']
        hour = data['hour']
        if not isinstance(hour, int) or not (0 <= hour <= 23):
            return jsonify({"error": "'hour' must be an integer between 0 and 23"}), 400

        score = predict_engagement_score(platform, hour)
        return jsonify({"engagement_score": score})

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)