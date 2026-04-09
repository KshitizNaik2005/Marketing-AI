# Utility functions for the ML service

def validate_timestamp(ts):
    """Validate if timestamp is in ISO format"""
    try:
        datetime.fromisoformat(ts.replace('Z', '+00:00'))
        return True
    except (ValueError, AttributeError):
        return False