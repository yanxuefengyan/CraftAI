// ==================== 全局状态 ====================
let currentProject = null;
let currentStep = 0;
let currentReview = null;
let uploadedImage = null;

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', function() {
  initProjects();
  updateUserInfo();
  updateStats();
  checkUserName();
});

// ==================== 导航路由 ====================
function navigate(page) {
  if (page === 'projects-section') {
    document.getElementById('projects-section').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  const targetPage = document.getElementById('page-' + page);
  if (targetPage) {
    targetPage.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const navLink = document.querySelector('.nav-link[data-page="' + page + '"]');
  if (navLink) navLink.classList.add('active');

  if (page === 'mylearning') {
    updateMyLearning();
  }
}

// ==================== 项目初始化 ====================
function initProjects() {
  const grid = document.getElementById('projectGrid');
  grid.innerHTML = heritageProjects.map(p => `
    <div class="project-card" onclick="openProject('${p.id}')">
      <div class="card-image">
        <img src="${p.coverImage}" alt="${p.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="card-placeholder" style="display:none;">
          <span>${p.category}</span>
        </div>
        <div class="card-difficulty">
          ${renderStars(p.difficulty)}
        </div>
      </div>
      <div class="card-content">
        <div class="card-category">${p.category}</div>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-footer">
          <span class="card-duration">⏱ ${p.duration}</span>
          <span class="card-steps">${p.steps.length}个步骤</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderStars(count) {
  let stars = '';
  for (let i = 0; i < 5; i++) {
    stars += `<span class="star ${i < count ? 'filled' : ''}">★</span>`;
  }
  return stars;
}

// ==================== 项目详情 ====================
function openProject(projectId) {
  const project = heritageProjects.find(p => p.id === projectId);
  if (!project) return;

  currentProject = project;
  currentStep = 0;

  document.getElementById('projectCategory').textContent = project.category;
  document.getElementById('projectTitle').textContent = project.name;
  document.getElementById('projectDuration').textContent = project.duration;
  document.getElementById('projectStepsCount').textContent = project.steps.length + '步';
  document.getElementById('projectDesc').textContent = project.description;
  document.getElementById('projectHistory').textContent = project.history;
  document.getElementById('difficultyStars').innerHTML = renderStars(project.difficulty);

  document.getElementById('materialsList').innerHTML = project.materials.map(m => `
    <li><span class="material-dot">●</span>${m}</li>
  `).join('');

  document.getElementById('stepTimeline').innerHTML = project.steps.map((s, i) => `
    <div class="timeline-item" onclick="jumpToStep(${i})">
      <div class="timeline-dot">${i + 1}</div>
      <div class="timeline-content">
        <h5 class="timeline-title">${s.title}</h5>
        <p class="timeline-desc">${s.description.substring(0, 40)}...</p>
      </div>
    </div>
  `).join('');

  const progress = Storage.getProgress()[projectId];
  const sidebarProgress = document.getElementById('sidebarProgress');
  const startBtn = document.querySelector('.btn-start');
  
  if (progress && progress.completedSteps.length > 0) {
    sidebarProgress.style.display = 'block';
    startBtn.style.display = 'none';
    const percent = Math.round(progress.completedSteps.length / project.steps.length * 100);
    updateProgressRing(percent);
  } else {
    sidebarProgress.style.display = 'none';
    startBtn.style.display = 'block';
  }

  const hero = document.getElementById('projectHero');
  hero.style.backgroundImage = `linear-gradient(135deg, rgba(44,24,16,0.7) 0%, rgba(196,92,62,0.5) 100%), url(${project.coverImage})`;

  navigate('project');
}

function updateProgressRing(percent) {
  const ring = document.getElementById('progressRing');
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  ring.style.strokeDasharray = circumference;
  ring.style.strokeDashoffset = offset;
  document.getElementById('progressPercent').textContent = percent + '%';
}

function jumpToStep(stepIndex) {
  startLearning();
  currentStep = stepIndex;
  updateStepView();
}

// ==================== 学习工坊 ====================
function startLearning() {
  if (!currentProject) return;

  const progress = Storage.getProgress()[currentProject.id];
  if (progress) {
    currentStep = Math.min(progress.currentStep, currentProject.steps.length - 1);
  } else {
    currentStep = 0;
    Storage.setProgress(currentProject.id, 0, []);
  }

  document.getElementById('workshopProjectName').textContent = currentProject.name;
  renderStepList();
  updateStepView();
  navigate('workshop');
}

function backToProject() {
  if (currentProject) {
    openProject(currentProject.id);
  } else {
    navigate('home');
  }
}

function renderStepList() {
  const progress = Storage.getProgress()[currentProject.id];
  const completedSteps = progress ? progress.completedSteps : [];

  document.getElementById('stepList').innerHTML = currentProject.steps.map((s, i) => `
    <div class="step-item ${i === currentStep ? 'active' : ''} ${completedSteps.includes(i) ? 'completed' : ''}" onclick="goToStep(${i})">
      <div class="step-item-num">${completedSteps.includes(i) ? '✓' : i + 1}</div>
      <div class="step-item-info">
        <span class="step-item-title">${s.title}</span>
      </div>
    </div>
  `).join('');
}

function goToStep(stepIndex) {
  currentStep = stepIndex;
  updateStepView();
}

function updateStepView() {
  if (!currentProject) return;

  const step = currentProject.steps[currentStep];
  const totalSteps = currentProject.steps.length;
  const progress = Storage.getProgress()[currentProject.id];
  const completedSteps = progress ? progress.completedSteps : [];

  document.getElementById('workshopStepInfo').textContent = `第 ${currentStep + 1} 步 / 共 ${totalSteps} 步`;
  document.getElementById('stepNumDisplay').textContent = currentStep + 1;
  document.getElementById('stepTitle').textContent = step.title;
  document.getElementById('stepDescription').textContent = step.description;

  const percent = ((currentStep + 1) / totalSteps) * 100;
  document.getElementById('workshopProgressFill').style.width = percent + '%';

  document.getElementById('tipsList').innerHTML = step.tips.map(t => `<li>▸ ${t}</li>`).join('');

  // 渲染常见错误提示
  const commonMistakesEl = document.getElementById('commonMistakes');
  if (step.commonMistakes && step.commonMistakes.length > 0) {
    commonMistakesEl.innerHTML = step.commonMistakes.map(m => `
      <div class="mistake-item">
        <div class="mistake-problem">
          <span class="mistake-icon">⚠</span>
          <span>${m.mistake}</span>
        </div>
        <div class="mistake-solution">
          <span class="solution-icon">✓</span>
          <span>${m.solution}</span>
        </div>
      </div>
    `).join('');
    commonMistakesEl.style.display = 'block';
  } else {
    commonMistakesEl.style.display = 'none';
  }

  if (step.materials && step.materials.length > 0) {
    document.getElementById('stepMaterialsBadge').style.display = 'flex';
    document.getElementById('materialsTip').innerHTML = step.materials.map(m => `<span>${m}</span>`).join('');
  } else {
    document.getElementById('stepMaterialsBadge').style.display = 'none';
  }

  document.getElementById('prevStepBtn').style.visibility = currentStep === 0 ? 'hidden' : 'visible';
  
  const nextBtn = document.getElementById('nextStepBtn');
  if (currentStep === totalSteps - 1) {
    nextBtn.innerHTML = `
      完成学习 🏆
    `;
  } else {
    nextBtn.innerHTML = `
      下一步
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    `;
  }

  Storage.setProgress(currentProject.id, currentStep, completedSteps);
  renderStepList();
}

function prevStep() {
  if (currentStep > 0) {
    currentStep--;
    updateStepView();
  }
}

function nextStep() {
  if (!currentProject) return;
  
  const totalSteps = currentProject.steps.length;
  const progress = Storage.getProgress()[currentProject.id];
  let completedSteps = progress ? [...progress.completedSteps] : [];

  if (!completedSteps.includes(currentStep)) {
    completedSteps.push(currentStep);
    completedSteps.sort((a, b) => a - b);
    Storage.setProgress(currentProject.id, currentStep, completedSteps);
  }

  if (currentStep < totalSteps - 1) {
    currentStep++;
    updateStepView();
  } else {
    if (!completedSteps.includes(currentStep)) {
      completedSteps.push(currentStep);
      Storage.setProgress(currentProject.id, currentStep, completedSteps);
    }
    completeProject();
  }
}

function completeProject() {
  Storage.addCertificate(currentProject.id, currentProject.name);
  showCertificate(currentProject);
}

// ==================== AI点评 ====================
function openReview() {
  currentReview = null;
  uploadedImage = null;
  
  document.getElementById('uploadSection').style.display = 'block';
  document.getElementById('analyzingSection').style.display = 'none';
  document.getElementById('resultSection').style.display = 'none';
  document.getElementById('uploadPreview').style.display = 'none';
  document.getElementById('fileInput').value = '';
  document.getElementById('analyzeBtn').disabled = true;

  navigate('review');
}

function closeReview() {
  if (currentProject) {
    navigate('workshop');
  } else {
    navigate('home');
  }
}

function handleFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    uploadedImage = e.target.result;
    document.getElementById('previewImage').src = uploadedImage;
    document.getElementById('uploadPreview').style.display = 'block';
    document.getElementById('uploadArea').style.display = 'none';
    document.getElementById('analyzeBtn').disabled = false;
  };
  reader.readAsDataURL(file);
}

function resetUpload() {
  uploadedImage = null;
  document.getElementById('uploadPreview').style.display = 'none';
  document.getElementById('uploadArea').style.display = 'flex';
  document.getElementById('fileInput').value = '';
  document.getElementById('analyzeBtn').disabled = true;
}

function analyzeImage() {
  if (!uploadedImage) {
    showToast('请先上传作品照片');
    return;
  }

  document.getElementById('uploadSection').style.display = 'none';
  document.getElementById('analyzingSection').style.display = 'block';

  const steps = ['analyzeStep1', 'analyzeStep2', 'analyzeStep3', 'analyzeStep4'];
  let current = 0;

  const interval = setInterval(() => {
    if (current < steps.length) {
      document.getElementById(steps[current]).classList.add('done');
      current++;
    } else {
      clearInterval(interval);
      showReviewResult();
    }
  }, 600);
}

function showReviewResult() {
  const review = generateReview(currentStep, currentProject ? currentProject.id : null);
  currentReview = review;

  document.getElementById('analyzingSection').style.display = 'none';
  document.getElementById('resultSection').style.display = 'block';

  document.getElementById('resultBadge').textContent = review.rating;
  document.getElementById('resultBadge').className = 'result-badge ' + getRatingClass(review.rating);
  document.getElementById('scoreNum').textContent = review.score;
  document.getElementById('scoreStars').innerHTML = renderStars(review.stars);

  const dimKeys = ['completion', 'detail', 'aesthetics'];
  document.getElementById('dimensionList').innerHTML = dimKeys.map(key => {
    const dim = review.dimensions[key];
    if (!dim) return '';
    return `
      <div class="dimension-item">
        <div class="dimension-header">
          <span class="dimension-label">${dim.label}</span>
          <div class="dimension-score">
            <div class="dimension-stars">${renderStars(dim.stars)}</div>
            <span class="dimension-score-num">${dim.score}</span>
          </div>
        </div>
        <p class="dimension-desc">${dim.description}</p>
        <ul class="dimension-strengths">
          ${dim.strengths.slice(0, 2).map(s => `<li>✓ ${s}</li>`).join('')}
        </ul>
      </div>
    `;
  }).join('');

  document.getElementById('strengthsList').innerHTML = review.overallStrengths.map(s => `
    <li><span class="list-icon">✓</span>${s}</li>
  `).join('');

  document.getElementById('suggestionsList').innerHTML = review.suggestions.map(s => `
    <li><span class="list-icon">✎</span>${s}</li>
  `).join('');

  document.getElementById('adviceText').textContent = review.nextStepAdvice;

  if (currentProject && currentStep === currentProject.steps.length - 1) {
    document.getElementById('reviewNextText').textContent = '完成学习';
  } else {
    document.getElementById('reviewNextText').textContent = '继续下一步';
  }

  showToast('AI点评完成！');
}

function renderStars(count) {
  let stars = '';
  for (let i = 0; i < 5; i++) {
    stars += `<span class="star-icon ${i < count ? 'filled' : ''}">★</span>`;
  }
  return stars;
}

function getRatingClass(rating) {
  switch(rating) {
    case '优秀': return 'excellent';
    case '良好': return 'good';
    case '及格': return 'fair';
    default: return 'good';
  }
}

function retryReview() {
  resetUpload();
  document.getElementById('resultSection').style.display = 'none';
  document.getElementById('uploadSection').style.display = 'block';
  document.querySelectorAll('.analyzing-steps span').forEach(s => s.classList.remove('done'));
}

function finishReview() {
  if (currentProject) {
    if (currentStep === currentProject.steps.length - 1) {
      const progress = Storage.getProgress()[currentProject.id];
      let completedSteps = progress ? [...progress.completedSteps] : [];
      if (!completedSteps.includes(currentStep)) {
        completedSteps.push(currentStep);
        Storage.setProgress(currentProject.id, currentStep, completedSteps);
      }
      completeProject();
    } else {
      nextStep();
      navigate('workshop');
    }
  } else {
    navigate('home');
  }
}

// ==================== 证书 ====================
function showCertificate(project) {
  const certs = Storage.getCertificates();
  const cert = certs.find(c => c.projectId === project.id);
  
  if (cert) {
    document.getElementById('certUserName').textContent = cert.userName;
    document.getElementById('certProjectName').textContent = cert.projectName;
    const date = new Date(cert.completedAt);
    document.getElementById('certDate').textContent = `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
    document.getElementById('certId').textContent = 'NHY' + cert.id;
  }

  navigate('certificate');
  
  setTimeout(() => {
    document.getElementById('certificateScroll').classList.add('unroll');
  }, 100);
}

function shareCertificate() {
  if (navigator.share) {
    navigator.share({
      title: '我的非遗手作学习证书',
      text: `我在非遗手作AI小导师完成了${currentProject ? currentProject.name : ''}的学习，快来一起体验吧！`,
    });
  } else {
    generateCertificateImage().then(canvas => {
      if (navigator.clipboard && canvas) {
        canvas.toBlob(blob => {
          if (blob) {
            const item = new ClipboardItem({ 'image/png': blob });
            navigator.clipboard.write([item]).then(() => {
              showToast('证书图片已复制到剪贴板');
            }).catch(() => {
              showToast('证书链接已复制到剪贴板');
            });
          }
        });
      } else {
        showToast('证书链接已复制到剪贴板');
      }
    });
  }
}

function generateCertificateImage() {
  const certElement = document.getElementById('certificateScroll');
  if (!certElement || !window.html2canvas) {
    return Promise.resolve(null);
  }
  
  const originalScale = certElement.style.transform;
  certElement.style.transform = 'scale(1)';
  
  return html2canvas(certElement, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#fffaf0',
    logging: false,
  }).then(canvas => {
    certElement.style.transform = originalScale;
    return canvas;
  }).catch(err => {
    certElement.style.transform = originalScale;
    console.error('生成证书图片失败:', err);
    return null;
  });
}

function downloadCertificate() {
  const btn = (event && event.target) ? event.target.closest('button') : null;
  const originalText = btn ? btn.innerHTML : null;
  
  if (!window.html2canvas) {
    showToast('证书图片生成功能加载中，请稍候...');
    return;
  }
  
  if (btn) {
    btn.innerHTML = '<span class="btn-icon">⏳</span>生成中...';
    btn.disabled = true;
  }
  
  generateCertificateImage().then(canvas => {
    if (canvas) {
      const link = document.createElement('a');
      const projectName = currentProject ? currentProject.name : '非遗手作';
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      link.download = `非遗学习证书_${projectName}_${dateStr}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('证书图片已保存');
    } else {
      showToast('证书图片生成失败，请重试');
    }
    if (btn && originalText) {
      btn.innerHTML = originalText;
      btn.disabled = false;
    }
  });
}

// ==================== 我的学习 ====================
function updateMyLearning() {
  const progress = Storage.getProgress();
  const certs = Storage.getCertificates();
  const userName = Storage.getUserName();

  document.getElementById('myUserName').textContent = userName;
  document.getElementById('myAvatar').textContent = userName.charAt(0);

  const inProgressProjects = [];
  const completedProjects = [];

  heritageProjects.forEach(project => {
    const p = progress[project.id];
    if (p && p.completedSteps.length > 0) {
      if (p.completedSteps.length >= project.steps.length) {
        completedProjects.push(project);
      } else {
        inProgressProjects.push({ project, progress: p });
      }
    }
  });

  document.getElementById('myProgressCount').textContent = inProgressProjects.length;
  document.getElementById('myCompletedCount').textContent = completedProjects.length;
  document.getElementById('myCertCount').textContent = certs.length;

  const inProgressGrid = document.getElementById('inProgressGrid');
  if (inProgressProjects.length > 0) {
    inProgressGrid.style.display = 'grid';
    document.getElementById('inProgressEmpty').style.display = 'none';
    inProgressGrid.innerHTML = inProgressProjects.map(({ project, progress }) => {
      const percent = Math.round(progress.completedSteps.length / project.steps.length * 100);
      return `
        <div class="learning-card" onclick="openProject('${project.id}')">
          <div class="learning-card-img">
            <img src="${project.coverImage}" alt="${project.name}" onerror="this.style.display='none'">
          </div>
          <div class="learning-card-content">
            <h4>${project.name}</h4>
            <div class="learning-progress">
              <div class="learning-progress-bar">
                <div class="learning-progress-fill" style="width:${percent}%"></div>
              </div>
              <span>${percent}%</span>
            </div>
            <button class="btn btn-primary btn-small">继续学习</button>
          </div>
        </div>
      `;
    }).join('');
  } else {
    inProgressGrid.style.display = 'none';
    document.getElementById('inProgressEmpty').style.display = 'flex';
  }

  const completedGrid = document.getElementById('completedGrid');
  if (completedProjects.length > 0) {
    completedGrid.style.display = 'grid';
    document.getElementById('completedEmpty').style.display = 'none';
    completedGrid.innerHTML = completedProjects.map(project => `
      <div class="learning-card completed" onclick="openProject('${project.id}')">
        <div class="learning-card-img">
          <img src="${project.coverImage}" alt="${project.name}" onerror="this.style.display='none'">
          <div class="completed-badge">✓ 已完成</div>
        </div>
        <div class="learning-card-content">
          <h4>${project.name}</h4>
          <button class="btn btn-secondary btn-small">查看证书</button>
        </div>
      </div>
    `).join('');
  } else {
    completedGrid.style.display = 'none';
    document.getElementById('completedEmpty').style.display = 'flex';
  }

  const certGrid = document.getElementById('certGrid');
  if (certs.length > 0) {
    certGrid.style.display = 'grid';
    document.getElementById('certEmpty').style.display = 'none';
    certGrid.innerHTML = certs.map(cert => `
      <div class="cert-card" onclick="viewCertificate('${cert.projectId}')">
        <div class="cert-card-inner">
          <div class="cert-card-header">
            <span>🏆</span>
          </div>
          <div class="cert-card-body">
            <h4>${cert.projectName}</h4>
            <p>${cert.userName}</p>
          </div>
          <div class="cert-card-footer">
            ${new Date(cert.completedAt).toLocaleDateString('zh-CN')}
          </div>
        </div>
      </div>
    `).join('');
  } else {
    certGrid.style.display = 'none';
    document.getElementById('certEmpty').style.display = 'flex';
  }
}

function viewCertificate(projectId) {
  const project = heritageProjects.find(p => p.id === projectId);
  if (project) {
    currentProject = project;
    showCertificate(project);
  }
}

function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
  
  document.querySelector('.tab-btn[data-tab="' + tabName + '"]').classList.add('active');
  document.getElementById('tab-' + tabName).classList.add('active');
}

// ==================== 用户信息 ====================
function updateUserInfo() {
  const name = Storage.getUserName();
  document.getElementById('navUserName').textContent = name;
  document.getElementById('userAvatar').textContent = name.charAt(0);
  document.getElementById('statCompleted').textContent = Storage.getCompletedCount();
}

function updateStats() {
  document.getElementById('statCompleted').textContent = Storage.getCompletedCount();
}

function checkUserName() {
  const name = Storage.getUserName();
  if (name === '非遗学徒') {
    setTimeout(() => {
      document.getElementById('nameModal').classList.add('show');
    }, 500);
  }
}

function saveName() {
  const input = document.getElementById('nameInput');
  const name = input.value.trim();
  if (!name) {
    showToast('请输入昵称');
    return;
  }
  Storage.setUserName(name);
  updateUserInfo();
  closeNameModal();
  showToast('欢迎你，' + name + '！');
}

function closeNameModal() {
  document.getElementById('nameModal').classList.remove('show');
}

// ==================== Toast 提示 ====================
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// ==================== 拖拽上传 ====================
document.addEventListener('DOMContentLoaded', function() {
  const uploadArea = document.getElementById('uploadArea');
  if (uploadArea) {
    uploadArea.addEventListener('dragover', function(e) {
      e.preventDefault();
      uploadArea.classList.add('dragover');
    });
    uploadArea.addEventListener('dragleave', function(e) {
      e.preventDefault();
      uploadArea.classList.remove('dragover');
    });
    uploadArea.addEventListener('drop', function(e) {
      e.preventDefault();
      uploadArea.classList.remove('dragover');
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function(ev) {
          uploadedImage = ev.target.result;
          document.getElementById('previewImage').src = uploadedImage;
          document.getElementById('uploadPreview').style.display = 'block';
          document.getElementById('uploadArea').style.display = 'none';
          document.getElementById('analyzeBtn').disabled = false;
        };
        reader.readAsDataURL(file);
      }
    });
  }
});
