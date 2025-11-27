import requests

def maxProfit(organizer):
    base_url = "https://jsonmock.hackerrank.com/api/events"
    page = 1
    max_profit = -1
    best_event = ""

    while True:
        # Fetch data for the current page
        response = requests.get(f"{base_url}?organized_by={organizer}&page={page}")
        data = response.json()
        
        # Loop through each event
        for event in data.get('data', []):
            prices = event.get('ticket_prices', [0, 0, 0])
            capacity_left = int(event.get('capacity_left', 0))
            registered = int(event.get('people_registered', 0))

            total_seats = capacity_left + registered
            
            # Calculate profit safely
            profit = total_seats * (
                0.5 * float(prices[0]) +
                0.3 * float(prices[1]) +
                0.2 * float(prices[2])
            )
            
            profit = round(profit, 2)
            
            # Update best event if profit is greater
            if profit > max_profit:
                max_profit = profit
                best_event = event.get('name', '')

        # Exit loop after the last page
        if page >= data.get('total_pages', 0):
            break
        page += 1

    return best_event