/* Reset */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

/* Body */
body {
    height: 100vh;
    background-image: url("background.jpg"); /* Replace with your image */
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    display: flex;
    justify-content: center;
    align-items: center;
}

/* Login container */
.login-container {
    background: #fff;
    padding: 30px;
    width: 320px;
    border-radius: 10px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

/* Heading */
.login-container h2 {
    text-align: center;
    margin-bottom: 20px;
    color: #333;
}

/* Input box */
.input-box {
    position: relative;
    margin-bottom: 20px;
}

.input-box input {
    width: 100%;
    padding: 12px 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
    outline: none;
    font-size: 16px;
}

/* Floating label */
.input-box label {
    position: absolute;
    top: 50%;
    left: 10px;
    color: #999;
    font-size: 14px;
    pointer-events: none;
    transform: translateY(-50%);
    transition: 0.3s ease;
    background: #fff;
    padding: 0 5px;
}

/* Move label up when input is focused or has value */
.input-box input:focus + label,
.input-box input:valid + label {
    top: -8px;
    font-size: 12px;
    color: #667eea;
}

/* Button */
button {
    width: 100%;
    padding: 12px;
    background: #667eea;
    border: none;
    color: white;
    font-size: 16px;
    border-radius: 5px;
    cursor: pointer;
    transition: 0.3s;
}

button:hover {
    background: #5a67d8;
}

/* Forgot password link */
.signup-text {
    text-align: center;
    margin-top: 15px;
    font-size: 14px;
}

.signup-text a {
    color: #667eea;
    text-decoration: none;
}

.signup-text a:hover {
    text-decoration: underline;
}

