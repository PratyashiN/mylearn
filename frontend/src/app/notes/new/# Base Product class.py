int solution(char[][] puzzle) {
    int maxValue = Integer.MIN_VALUE;
    int rows = puzzle.length;
    int cols = puzzle[0].length;
    
    // Check all possible starting positions (must be digits)
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (Character.isDigit(puzzle[i][j])) {
                // Try rightward direction
                maxValue = Math.max(maxValue, evaluateExpression(puzzle, i, j, 0, 1));
                
                // Try downward direction  
                maxValue = Math.max(maxValue, evaluateExpression(puzzle, i, j, 1, 0));
            }
        }
    }
    
    return maxValue;
}

int evaluateExpression(char[][] puzzle, int startRow, int startCol, int rowDir, int colDir) {
    int maxResult = Integer.MIN_VALUE;
    StringBuilder currentExpr = new StringBuilder();
    int row = startRow;
    int col = startCol;
    
    while (row < puzzle.length && col < puzzle[0].length) {
        char currentChar = puzzle[row][col];
        
        // Check if we can add this character to current expression
        if (currentExpr.length() == 0) {
            // Must start with digit
            if (Character.isDigit(currentChar)) {
                currentExpr.append(currentChar);
                maxResult = Math.max(maxResult, calculateValue(currentExpr.toString()));
            } else {
                break; // Invalid: starts with operator
            }
        } else {
            char lastChar = currentExpr.charAt(currentExpr.length() - 1);
            
            if (Character.isDigit(lastChar)) {
                // Last was digit, now must be operator
                if (currentChar == '+' || currentChar == '-') {
                    currentExpr.append(currentChar);
                } else {
                    break; // Invalid: consecutive digits
                }
            } else {
                // Last was operator, now must be digit
                if (Character.isDigit(currentChar)) {
                    currentExpr.append(currentChar);
                    maxResult = Math.max(maxResult, calculateValue(currentExpr.toString()));
                } else {
                    break; // Invalid: consecutive operators
                }
            }
        }
        
        // Move in specified direction
        row += rowDir;
        col += colDir;
    }
    
    return maxResult;
}

int calculateValue(String expression) {
    if (expression.isEmpty()) return Integer.MIN_VALUE;
    
    int result = expression.charAt(0) - '0';
    
    for (int i = 1; i < expression.length(); i += 2) {
        char operator = expression.charAt(i);
        int digit = expression.charAt(i + 1) - '0';
        
        if (operator == '+') {
            result += digit;
        } else if (operator == '-') {
            result -= digit;
        }
    }
    
    return result;
}