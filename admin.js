<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Forgot Password</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="/POS TRANSACTION MANAGEMENT(02-17-2026)/forgot/forgot.css">
</head>
<body>

<div class="container">
    <h2>Forgot Password</h2>

    <form id="emailForm">
        <div class="input-box">
            <input type="email" id="email" required>
            <label>Email</label>
        </div>
        <button type="submit">Send Code</button>
    </form>

    <form id="codeForm" style="display:none;">
        <div class="input-box">
            <input type="text" id="code" required>
            <label>Enter Code</label>
        </div>
        <button type="submit">Verify Code</button>
    </form>

    <p id="message"></p>
</div>

<script src="/POS TRANSACTION MANAGEMENT(02-17-2026)/forgot/forgot.js"></script>
</body>
</html>

