# Test Syntax Highlighting

Tento článek testuje zvýraznění syntaxe pro různé programovací jazyky.

## JavaScript

```javascript
// Funkce pro výpočet faktoriálu
function factorial(n) {
  if (n <= 1) {
    return 1;
  }
  return n * factorial(n - 1);
}

// Test s arrow funkcí
const greet = (name) => {
  console.log(`Hello, ${name}!`);
};

// Objekt s metodami
const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => a / b
};
```

## Python

```python
# Třída pro reprezentaci osoby
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def greet(self):
        return f"Hello, my name is {self.name} and I am {self.age} years old."

# List comprehension
squares = [x**2 for x in range(10)]

# Decorator
def timer(func):
    def wrapper(*args, **kwargs):
        import time
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {end - start} seconds")
        return result
    return wrapper
```

## HTML

```html
<!DOCTYPE html>
<html lang="cs">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test Page</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f0f0f0;
        }
    </style>
</head>
<body>
    <h1>Welcome to Test Page</h1>
    <p>This is a paragraph with <strong>bold</strong> and <em>italic</em> text.</p>
    <button onclick="alert('Hello!')">Click me</button>
</body>
</html>
```

## CSS

```css
/* Modern CSS layout */
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  padding: 1rem;
}

.card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}

/* Responsive media query */
@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;
  }
}
```

## JSON

```json
{
  "name": "tech-blog-spa",
  "version": "1.0.0",
  "description": "Technical blog with syntax highlighting",
  "dependencies": {
    "react": "^18.2.0",
    "react-markdown": "^9.0.1",
    "react-syntax-highlighter": "^15.6.1"
  },
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

## Bash

```bash
#!/bin/bash

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Install dependencies
if command_exists npm; then
    echo "Installing dependencies..."
    npm install
else
    echo "npm is not installed!"
    exit 1
fi

# Build the project
npm run build

# Deploy to server
rsync -avz dist/ user@server:/var/www/html/
```

## SQL

```sql
-- Create users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO users (username, email) VALUES
    ('john_doe', 'john@example.com'),
    ('jane_smith', 'jane@example.com');

-- Complex query with JOIN
SELECT 
    u.username,
    COUNT(p.id) as post_count,
    MAX(p.created_at) as last_post
FROM users u
LEFT JOIN posts p ON u.id = p.user_id
GROUP BY u.id, u.username
HAVING COUNT(p.id) > 5
ORDER BY post_count DESC;
```

## Kód bez specifikovaného jazyka

```
Toto je blok kódu bez specifikovaného jazyka.
Měl by být zobrazen s výchozím formátováním.
Bez barevného zvýraznění syntaxe.
```

## Inline kód

Zde je příklad inline kódu: `const x = 42;` který by měl být zobrazen jinak než bloky kódu.