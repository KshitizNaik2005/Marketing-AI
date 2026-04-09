from collections import Counter, defaultdict
from datetime import datetime

def predict_best_time(posts):
    """
    Predict the best time to post for each platform based on historical posts.
    Returns a dict of platform -> best_time (HH:MM format).
    """
    if not posts:
        # Default times for all platforms
        return {
            "Instagram": "18:00",
            "Facebook": "20:00",
            "Twitter": "12:00",
            "LinkedIn": "09:00"
        }

    # Group timestamps by platform
    platform_hours = defaultdict(list)

    for post in posts:
        try:
            platform = post.get('platform')
            timestamp = post.get('timestamp')
            if platform and timestamp:
                dt = datetime.fromisoformat(timestamp.replace('Z', '+00:00'))
                platform_hours[platform].append(dt.hour)
        except (ValueError, AttributeError, KeyError):
            continue  # Skip invalid posts

    # Compute most frequent hour for each platform
    best_times = {}
    for platform in ["Instagram", "Facebook", "Twitter", "LinkedIn"]:
        hours = platform_hours.get(platform, [])
        if hours:
            hour_counts = Counter(hours)
            most_common_hour = hour_counts.most_common(1)[0][0]
            best_times[platform] = f"{most_common_hour:02d}:00"
        else:
            # Fallback defaults
            defaults = {
                "Instagram": "18:00",
                "Facebook": "20:00",
                "Twitter": "12:00",
                "LinkedIn": "09:00"
            }
            best_times[platform] = defaults.get(platform, "18:00")

    return best_times

def predict_engagement_score(platform, hour):
    """
    Predict engagement score for a given platform and posting hour.
    Returns a score from 0-100.
    """
    # Default recommended hours (could be computed from data, but simplified)
    recommended_hours = {
        "Instagram": 18,
        "Facebook": 20,
        "Twitter": 12,
        "LinkedIn": 9
    }

    base_scores = {
        "Instagram": 70,
        "Facebook": 60,
        "Twitter": 50,
        "LinkedIn": 65
    }

    rec_hour = recommended_hours.get(platform, 18)
    base_score = base_scores.get(platform, 70)

    if hour == rec_hour:
        score = base_score + 15
    elif abs(hour - rec_hour) <= 2:
        score = base_score + 5
    else:
        score = base_score

    return min(score, 100)