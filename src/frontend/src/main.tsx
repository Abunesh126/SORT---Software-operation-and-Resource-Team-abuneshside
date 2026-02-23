<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Deploy - Automated Website Generator</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }

        .container {
            max-width: 1400px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            overflow: hidden;
        }

        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }

        .header h1 {
            font-size: 2.5em;
            margin-bottom: 10px;
        }

        .header p {
            font-size: 1.1em;
            opacity: 0.9;
        }

        .main-content {
            display: grid;
            grid-template-columns: 1fr 400px;
            gap: 30px;
            padding: 30px;
        }

        .input-section {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }

        .form-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .form-group label {
            font-weight: 600;
            color: #333;
            font-size: 0.95em;
        }

        .form-group textarea,
        .form-group input,
        .form-group select {
            padding: 12px;
            border: 2px solid #e0e0e0;
            border-radius: 8px;
            font-size: 1em;
            transition: border-color 0.3s;
        }

        .form-group textarea:focus,
        .form-group input:focus,
        .form-group select:focus {
            outline: none;
            border-color: #667eea;
        }

        .form-group textarea {
            min-height: 120px;
            resize: vertical;
            font-family: inherit;
        }

        .tech-stack {
            display: flex;
            gap: 15px;
            padding: 10px;
            background: #f8f9fa;
            border-radius: 8px;
        }

        .tech-item {
            flex: 1;
            text-align: center;
            padding: 15px;
            background: white;
            border-radius: 8px;
            border: 2px solid #e0e0e0;
            font-weight: 600;
            color: #667eea;
        }

        .file-upload {
            position: relative;
            border: 2px dashed #667eea;
            border-radius: 8px;
            padding: 30px;
            text-align: center;
            background: #f8f9ff;
            cursor: pointer;
            transition: background 0.3s;
        }

        .file-upload:hover {
            background: #f0f2ff;
        }

        .file-upload input {
            position: absolute;
            opacity: 0;
            cursor: pointer;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
        }

        .file-list {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
            margin-top: 10px;
        }

        .file-item {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            background: #667eea;
            color: white;
            border-radius: 20px;
            font-size: 0.9em;
        }

        .file-item button {
            background: rgba(255,255,255,0.3);
            border: none;
            color: white;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            cursor: pointer;
            font-weight: bold;
        }

        .generate-btn {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 15px 30px;
            font-size: 1.1em;
            font-weight: 600;
            border-radius: 8px;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
        }

        .generate-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
        }

        .generate-btn:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            transform: none;
        }

        .progress-section {
            background: #f8f9fa;
            padding: 25px;
            border-radius: 12px;
            display: flex;
            flex-direction: column;
            gap: 20px;
        }

        .progress-header {
            font-size: 1.3em;
            font-weight: 700;
            color: #333;
            border-bottom: 2px solid #667eea;
            padding-bottom: 10px;
        }

        .progress-list {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }

        .progress-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.05);
            transition: all 0.3s;
        }

        .progress-item.active {
            border-left: 4px solid #667eea;
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
        }

        .progress-item.completed {
            border-left: 4px solid #4caf50;
        }

        .progress-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            background: #e0e0e0;
            color: #999;
            font-weight: bold;
            transition: all 0.3s;
        }

        .progress-item.active .progress-icon {
            background: #667eea;
            color: white;
            animation: pulse 1.5s infinite;
        }

        .progress-item.completed .progress-icon {
            background: #4caf50;
            color: white;
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }

        .progress-content {
            flex: 1;
        }

        .progress-title {
            font-weight: 600;
            color: #333;
            margin-bottom: 4px;
        }

        .progress-time {
            font-size: 0.85em;
            color: #666;
        }

        .result-box {
            background: white;
            padding: 20px;
            border-radius: 8px;
            border: 2px solid #4caf50;
            display: none;
        }

        .result-box.show {
            display: block;
            animation: slideIn 0.5s;
        }

        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .result-header {
            font-size: 1.2em;
            font-weight: 700;
            color: #4caf50;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .result-link {
            display: flex;
            gap: 10px;
            align-items: center;
        }

        .result-link input {
            flex: 1;
            padding: 12px;
            border: 2px solid #e0e0e0;
            border-radius: 8px;
            font-size: 0.95em;
        }

        .copy-btn, .visit-btn {
            padding: 12px 20px;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
        }

        .copy-btn {
            background: #667eea;
            color: white;
        }

        .visit-btn {
            background: #4caf50;
            color: white;
        }

        .copy-btn:hover, .visit-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }

        @media (max-width: 1024px) {
            .main-content {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🚀 AI Deploy Automation</h1>
            <p>From Prompt to Live Website in Minutes</p>
        </div>

        <div class="main-content">
            <div class="input-section">
                <div class="form-group">
                    <label>📝 Describe Your Project</label>
                    <textarea id="promptInput" placeholder="E.g., Create a portfolio website with dark mode, about section, and contact form..."></textarea>
                </div>

                <div class="form-group">
                    <label>💻 Tech Stack</label>
                    <div class="tech-stack">
                        <div class="tech-item">HTML5</div>
                        <div class="tech-item">CSS3</div>
                        <div class="tech-item">JavaScript</div>
                    </div>
                </div>

                <div class="form-group">
                    <label>🎨 Style & Theme</label>
                    <select id="themeSelect">
                        <option value="">Select a theme...</option>
                        <option value="modern">Modern & Minimalist</option>
                        <option value="dark">Dark Mode</option>
                        <option value="vibrant">Vibrant & Colorful</option>
                        <option value="professional">Professional & Clean</option>
                        <option value="creative">Creative & Artistic</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>📁 Upload Assets (Max 3 files: JPG, PNG)</label>
                    <div class="file-upload" onclick="document.getElementById('fileInput').click()">
                        <input type="file" id="fileInput" accept=".jpg,.jpeg,.png" multiple onchange="handleFileSelect(event)">
                        <p>Click to upload or drag files here</p>
                        <small>Maximum 3 images (JPG, PNG)</small>
                    </div>
                    <div class="file-list" id="fileList"></div>
                </div>

                <div class="form-group">
                    <label>📦 Repository Name</label>
                    <input type="text" id="repoName" placeholder="my-awesome-website">
                </div>

                <button class="generate-btn" onclick="startGeneration()">Generate & Deploy</button>
            </div>

            <div class="progress-section">
                <div class="progress-header">⚡ Deployment Progress</div>
                <div class="progress-list">
                    <div class="progress-item" id="step1">
                        <div class="progress-icon">1</div>
                        <div class="progress-content">
                            <div class="progress-title">Process Prompt</div>
                            <div class="progress-time">Waiting...</div>
                        </div>
                    </div>
                    <div class="progress-item" id="step2">
                        <div class="progress-icon">2</div>
                        <div class="progress-content">
                            <div class="progress-title">Coding Agent</div>
                            <div class="progress-time">Waiting...</div>
                        </div>
                    </div>
                    <div class="progress-item" id="step3">
                        <div class="progress-icon">3</div>
                        <div class="progress-content">
                            <div class="progress-title">Create Repository</div>
                            <div class="progress-time">Waiting...</div>
                        </div>
                    </div>
                    <div class="progress-item" id="step4">
                        <div class="progress-icon">4</div>
                        <div class="progress-content">
                            <div class="progress-title">Deploy & Host</div>
                            <div class="progress-time">Waiting...</div>
                        </div>
                    </div>
                </div>

                <div class="result-box" id="resultBox">
                    <div class="result-header">
                        ✅ Deployment Successful!
                    </div>
                    <div class="result-link">
                        <input type="text" id="websiteLink" readonly>
                        <button class="copy-btn" onclick="copyLink()">Copy</button>
                        <button class="visit-btn" onclick="visitWebsite()">Visit</button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        let uploadedFiles = [];
        const maxFiles = 3;

        function handleFileSelect(event) {
            const files = Array.from(event.target.files);
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
            
            for (let file of files) {
                if (uploadedFiles.length >= maxFiles) {
                    alert('Maximum 3 files allowed!');
                    break;
                }
                if (validTypes.includes(file.type)) {
                    uploadedFiles.push(file);
                } else {
                    alert(`${file.name} is not a valid format. Only JPG and PNG allowed.`);
                }
            }
            
            displayFiles();
            event.target.value = '';
        }

        function displayFiles() {
            const fileList = document.getElementById('fileList');
            fileList.innerHTML = '';
            
            uploadedFiles.forEach((file, index) => {
                const fileItem = document.createElement('div');
                fileItem.className = 'file-item';
                fileItem.innerHTML = `
                    <span>${file.name}</span>
                    <button onclick="removeFile(${index})">×</button>
                `;
                fileList.appendChild(fileItem);
            });
        }

        function removeFile(index) {
            uploadedFiles.splice(index, 1);
            displayFiles();
        }

        async function startGeneration() {
            const prompt = document.getElementById('promptInput').value;
            const theme = document.getElementById('themeSelect').value;
            const repoName = document.getElementById('repoName').value;

            if (!prompt || !theme || !repoName) {
                alert('Please fill in all required fields!');
                return;
            }

            const btn = document.querySelector('.generate-btn');
            btn.disabled = true;
            btn.textContent = 'Generating...';

            document.getElementById('resultBox').classList.remove('show');

            const steps = [
                { id: 'step1', name: 'Process Prompt', duration: 2000 },
                { id: 'step2', name: 'Coding Agent', duration: 8000 },
                { id: 'step3', name: 'Create Repository', duration: 3000 },
                { id: 'step4', name: 'Deploy & Host', duration: 5000 }
            ];

            for (let i = 0; i < steps.length; i++) {
                const step = steps[i];
                const element = document.getElementById(step.id);
                
                element.classList.add('active');
                element.querySelector('.progress-time').textContent = 'In progress...';
                element.querySelector('.progress-icon').textContent = '⚙️';
                
                const startTime = Date.now();
                await new Promise(resolve => setTimeout(resolve, step.duration));
                const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
                
                element.classList.remove('active');
                element.classList.add('completed');
                element.querySelector('.progress-time').textContent = `Completed in ${elapsed}s`;
                element.querySelector('.progress-icon').textContent = '✓';
            }

            const generatedUrl = `https://${repoName.toLowerCase().replace(/\s+/g, '-')}-deploy.netlify.app`;
            document.getElementById('websiteLink').value = generatedUrl;
            document.getElementById('resultBox').classList.add('show');

            btn.disabled = false;
            btn.textContent = 'Generate & Deploy';

            setTimeout(() => {
                steps.forEach(step => {
                    const element = document.getElementById(step.id);
                    element.classList.remove('completed');
                    element.querySelector('.progress-time').textContent = 'Waiting...';
                    element.querySelector('.progress-icon').textContent = step.id.replace('step', '');
                });
            }, 3000);
        }

        function copyLink() {
            const link = document.getElementById('websiteLink');
            link.select();
            document.execCommand('copy');
            
            const btn = event.target;
            const originalText = btn.textContent;
            btn.textContent = 'Copied!';
            setTimeout(() => btn.textContent = originalText, 2000);
        }

        function visitWebsite() {
            const link = document.getElementById('websiteLink').value;
            window.open(link, '_blank');
        }
    </script>
</body>
</html>