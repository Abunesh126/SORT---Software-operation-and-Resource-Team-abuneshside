import React, { useState } from 'react'

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('')
  const [theme, setTheme] = useState('')
  const [repoName, setRepoName] = useState('')
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(false)
  const [generatedUrl, setGeneratedUrl] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [activeStep, setActiveStep] = useState(-1)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const [stepTimes, setStepTimes] = useState<{ [key: number]: number }>({})
  const [selectedTechStack, setSelectedTechStack] = useState<string[]>(['HTML5', 'CSS3', 'JavaScript'])
  const [copyFeedback, setCopyFeedback] = useState('')
  const maxFiles = 3

  const techStacks = [
    { name: 'HTML5', icon: '🌐' },
    { name: 'CSS3', icon: '🎨' },
    { name: 'JavaScript', icon: '⚡' },
    { name: 'React', icon: '⚛️' },
    { name: 'Vue.js', icon: '💚' },
    { name: 'Angular', icon: '🅰️' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'Python', icon: '🐍' },
    { name: 'TypeScript', icon: '📘' },
    { name: 'Bootstrap', icon: '🅱️' },
    { name: 'Tailwind CSS', icon: '🎯' },
    { name: 'Next.js', icon: '▲' }
  ]

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png']
    
    const newFiles = [...uploadedFiles]
    for (let file of files) {
      if (newFiles.length >= maxFiles) {
        alert('Maximum 3 files allowed!')
        break
      }
      if (validTypes.includes(file.type)) {
        newFiles.push(file)
      } else {
        alert(`${file.name} is not a valid format. Only JPG and PNG allowed.`)
      }
    }
    
    setUploadedFiles(newFiles)
    event.target.value = ''
  }

  const removeFile = (index: number) => {
    const newFiles = [...uploadedFiles]
    newFiles.splice(index, 1)
    setUploadedFiles(newFiles)
  }

  const toggleTechStack = (tech: string) => {
    setSelectedTechStack(prev => {
      if (prev.includes(tech)) {
        return prev.filter(t => t !== tech)
      } else {
        return [...prev, tech]
      }
    })
  }

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  const startGeneration = async () => {
    if (!prompt || !theme || !repoName) {
      alert('Please fill in all required fields!')
      return
    }

    if (selectedTechStack.length === 0) {
      alert('Please select at least one tech stack!')
      return
    }

    setLoading(true)
    setShowResult(false)
    setActiveStep(-1)
    setCompletedSteps([])
    setStepTimes({})

    const steps = [
      { id: 0, name: 'Process Prompt', duration: 2000 },
      { id: 1, name: 'Coding Agent', duration: 8000 },
      { id: 2, name: 'Create Repository', duration: 3000 },
      { id: 3, name: 'Deploy & Host', duration: 5000 }
    ]

    try {
      for (let i = 0; i < steps.length; i++) {
        const startTime = Date.now()
        setActiveStep(i)
        await sleep(steps[i].duration)
        const endTime = Date.now()
        const elapsed = (endTime - startTime) / 1000
        
        setActiveStep(-1)
        setCompletedSteps(prev => [...prev, i])
        setStepTimes(prev => ({ ...prev, [i]: elapsed }))
      }

      // Generate URL based on repo name
      const url = `https://${repoName.toLowerCase().replace(/\s+/g, '-')}-deploy.netlify.app`
      setGeneratedUrl(url)
      setShowResult(true)

      // Reset after 10 seconds for demo purposes
      setTimeout(() => {
        setCompletedSteps([])
        setStepTimes({})
      }, 10000)

    } catch (error) {
      console.error('Generation failed:', error)
      alert('Generation failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(generatedUrl)
      setCopyFeedback('✅ Copied!')
      setTimeout(() => setCopyFeedback(''), 2000)
    } catch (error) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = generatedUrl
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopyFeedback('✅ Copied!')
      setTimeout(() => setCopyFeedback(''), 2000)
    }
  }

  const visitWebsite = () => {
    window.open(generatedUrl, '_blank')
  }

  const styles = {
    container: {
      maxWidth: '1400px',
      margin: '0 auto',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      overflow: 'hidden' as const
    },
    body: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      padding: '20px',
      margin: 0
    },
    header: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '30px',
      textAlign: 'center' as const
    },
    mainContent: {
      display: 'grid',
      gridTemplateColumns: window.innerWidth > 1024 ? '1fr 400px' : '1fr',
      gap: '30px',
      padding: '30px'
    },
    inputSection: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '20px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '8px'
    },
    label: {
      fontWeight: 600,
      color: '#333',
      fontSize: '0.95em'
    },
    input: {
      padding: '12px',
      border: '2px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '1em',
      transition: 'border-color 0.3s'
    },
    textarea: {
      padding: '12px',
      border: '2px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '1em',
      minHeight: '120px',
      resize: 'vertical' as const,
      fontFamily: 'inherit'
    },
    techStack: {
      display: 'flex',
      gap: '10px',
      padding: '10px',
      background: '#f8f9fa',
      borderRadius: '8px',
      flexWrap: 'wrap' as const
    },
    techItem: {
      padding: '12px 16px',
      background: 'white',
      borderRadius: '8px',
      border: '2px solid #e0e0e0',
      fontWeight: 600,
      color: '#667eea',
      cursor: 'pointer',
      transition: 'all 0.3s',
      fontSize: '0.9em',
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    techItemSelected: {
      background: '#667eea',
      color: 'white',
      borderColor: '#667eea'
    },
    fileUpload: {
      border: '2px dashed #667eea',
      borderRadius: '8px',
      padding: '30px',
      textAlign: 'center' as const,
      background: '#f8f9ff',
      cursor: 'pointer',
      transition: 'background 0.3s'
    },
    fileList: {
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap' as const,
      marginTop: '10px'
    },
    fileItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 12px',
      background: '#667eea',
      color: 'white',
      borderRadius: '20px',
      fontSize: '0.9em'
    },
    removeBtn: {
      background: 'rgba(255,255,255,0.3)',
      border: 'none',
      color: 'white',
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      cursor: 'pointer',
      fontWeight: 'bold'
    },
    generateBtn: {
      background: loading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      padding: '15px 30px',
      fontSize: '1.1em',
      fontWeight: 600,
      borderRadius: '8px',
      cursor: loading ? 'not-allowed' : 'pointer',
      transition: 'transform 0.2s, box-shadow 0.2s',
      opacity: loading ? 0.7 : 1
    },
    progressSection: {
      background: '#f8f9fa',
      padding: '25px',
      borderRadius: '12px',
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '20px'
    },
    progressHeader: {
      fontSize: '1.3em',
      fontWeight: 700,
      color: '#333',
      borderBottom: '2px solid #667eea',
      paddingBottom: '10px'
    },
    progressList: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '15px'
    },
    progressItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      padding: '15px',
      background: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      transition: 'all 0.3s'
    },
    progressItemActive: {
      borderLeft: '4px solid #667eea',
      boxShadow: '0 4px 12px rgba(102, 126, 234, 0.2)'
    },
    progressItemCompleted: {
      borderLeft: '4px solid #4caf50'
    },
    progressIcon: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      background: '#e0e0e0',
      color: '#999',
      fontWeight: 'bold',
      transition: 'all 0.3s'
    },
    progressIconActive: {
      background: '#667eea',
      color: 'white'
    },
    progressIconCompleted: {
      background: '#4caf50',
      color: 'white'
    },
    resultBox: {
      background: 'white',
      padding: '20px',
      borderRadius: '8px',
      border: '2px solid #4caf50',
      display: showResult ? 'block' : 'none',
      animation: showResult ? 'slideIn 0.5s ease-out' : 'none'
    },
    resultHeader: {
      fontSize: '1.2em',
      fontWeight: 700,
      color: '#4caf50',
      marginBottom: '15px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    resultLink: {
      display: 'flex',
      gap: '10px',
      alignItems: 'center'
    },
    linkInput: {
      flex: 1,
      padding: '12px',
      border: '2px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '0.95em'
    },
    copyBtn: {
      padding: '12px 20px',
      border: 'none',
      borderRadius: '8px',
      fontWeight: 600,
      cursor: 'pointer',
      background: '#667eea',
      color: 'white'
    },
    visitBtn: {
      padding: '12px 20px',
      border: 'none',
      borderRadius: '8px',
      fontWeight: 600,
      cursor: 'pointer',
      background: '#4caf50',
      color: 'white'
    }
  }

  return (
    <div style={styles.body}>
      <style>
        {`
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
          
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }
          
          .tech-item:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
          }
          
          .generate-btn:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
          }
        `}
      </style>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1>🚀 AI Deploy Automation</h1>
          <p>From Prompt to Live Website in Minutes</p>
        </div>

        <div style={styles.mainContent}>
          <div style={styles.inputSection}>
            <div style={styles.formGroup}>
              <label style={styles.label}>📝 Describe Your Project</label>
              <textarea 
                style={styles.textarea}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="E.g., Create a portfolio website with dark mode, about section, and contact form..."
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>💻 Tech Stack (Select multiple)</label>
              <div style={styles.techStack}>
                {techStacks.map((tech) => (
                  <div
                    key={tech.name}
                    style={{
                      ...styles.techItem,
                      ...(selectedTechStack.includes(tech.name) ? styles.techItemSelected : {})
                    }}
                    onClick={() => toggleTechStack(tech.name)}
                  >
                    <span>{tech.icon}</span>
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
              <small style={{ color: '#666', marginTop: '8px' }}>
                Selected: {selectedTechStack.join(', ')}
              </small>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>🎨 Style & Theme</label>
              <select 
                style={styles.input}
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              >
                <option value="">Select a theme...</option>
                <option value="modern">Modern & Minimalist</option>
                <option value="dark">Dark Mode</option>
                <option value="vibrant">Vibrant & Colorful</option>
                <option value="professional">Professional & Clean</option>
                <option value="creative">Creative & Artistic</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>📁 Upload Assets (Max 3 files: JPG, PNG)</label>
              <div style={styles.fileUpload}>
                <input 
                  type="file" 
                  accept=".jpg,.jpeg,.png" 
                  multiple 
                  onChange={handleFileSelect}
                  style={{ display: 'none' }}
                  id="fileInput"
                />
                <label htmlFor="fileInput" style={{ cursor: 'pointer' }}>
                  <p>Click to upload or drag files here</p>
                  <small>Maximum 3 images (JPG, PNG)</small>
                </label>
              </div>
              <div style={styles.fileList}>
                {uploadedFiles.map((file, index) => (
                  <div key={index} style={styles.fileItem}>
                    <span>{file.name}</span>
                    <button 
                      style={styles.removeBtn}
                      onClick={() => removeFile(index)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>📦 Repository Name</label>
              <input 
                type="text" 
                style={styles.input}
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                placeholder="my-awesome-website"
              />
            </div>

            <button 
              style={styles.generateBtn}
              onClick={startGeneration}
              disabled={loading}
            >
              {loading ? 'Generating...' : 'Generate & Deploy'}
            </button>
          </div>

          <div style={styles.progressSection}>
            <div style={styles.progressHeader}>
              ⚡ Deployment Progress 
              {loading || completedSteps.length > 0 ? (
                <span style={{ fontSize: '0.9em', fontWeight: 'normal', marginLeft: '10px' }}>
                  ({Math.round((completedSteps.length / 4) * 100)}% Complete)
                </span>
              ) : null}
            </div>
            
            {/* Progress Bar */}
            {(loading || completedSteps.length > 0) && (
              <div style={{
                width: '100%',
                height: '8px',
                background: '#e0e0e0',
                borderRadius: '4px',
                marginBottom: '15px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${(completedSteps.length / 4) * 100}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '4px',
                  transition: 'width 0.5s ease'
                }} />
              </div>
            )}
            
            <div style={styles.progressList}>
              {[
                { name: 'Process Prompt', id: 0 },
                { name: 'Coding Agent', id: 1 },
                { name: 'Create Repository', id: 2 },
                { name: 'Deploy & Host', id: 3 }
              ].map((step, index) => (
                <div 
                  key={index}
                  style={{
                    ...styles.progressItem,
                    ...(activeStep === index ? styles.progressItemActive : {}),
                    ...(completedSteps.includes(index) ? styles.progressItemCompleted : {})
                  }}
                >
                  <div 
                    style={{
                      ...styles.progressIcon,
                      ...(activeStep === index ? styles.progressIconActive : {}),
                      ...(completedSteps.includes(index) ? styles.progressIconCompleted : {})
                    }}
                  >
                    {completedSteps.includes(index) ? '✓' : 
                     activeStep === index ? '⚙️' : 
                     (index + 1)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: '#333', marginBottom: '4px' }}>
                      {step.name}
                    </div>
                    <div style={{ fontSize: '0.85em', color: '#666' }}>
                      {completedSteps.includes(index) ? 
                        `Completed in ${stepTimes[index]?.toFixed(1)}s` : 
                        activeStep === index ? 'In progress...' : 
                        'Waiting...'}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.resultBox}>
              <div style={styles.resultHeader}>
                🎉 Deployment Successful!
              </div>
              <div style={{ marginBottom: '15px', padding: '12px', background: '#f8fffe', borderRadius: '8px', border: '1px solid #4caf50' }}>
                <div style={{ fontSize: '0.9em', color: '#2e7d32', marginBottom: '8px' }}>
                  <strong>✅ Website Successfully Deployed!</strong>
                </div>
                <div style={{ fontSize: '0.85em', color: '#666' }}>
                  Tech Stack: {selectedTechStack.join(' • ')}
                </div>
                <div style={{ fontSize: '0.85em', color: '#666' }}>
                  Total Build Time: {Object.values(stepTimes).reduce((a, b) => a + b, 0).toFixed(1)}s
                </div>
              </div>
              <div style={styles.resultLink}>
                <input 
                  type="text" 
                  style={styles.linkInput}
                  value={generatedUrl}
                  readOnly
                />
                <button style={styles.copyBtn} onClick={copyLink}>
                  {copyFeedback || '📋 Copy'}
                </button>
                <button style={styles.visitBtn} onClick={visitWebsite}>
                  🚀 Visit Site
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
