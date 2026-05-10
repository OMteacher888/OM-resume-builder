// ============ 浏览器兼容性与容错处理 ============
(function ensureCompatibility() {
    // 确保console.log存在
    if (!window.console) {
        window.console = {
            log: function() {},
            error: function() {},
            warn: function() {}
        };
    }
    
    // 为老浏览器添加Object.assign polyfill
    if (typeof Object.assign !== 'function') {
        Object.assign = function(target) {
            if (target === null || target === undefined) {
                throw new TypeError('Cannot convert undefined or null to object');
            }
            
            target = Object(target);
            for (var index = 1; index < arguments.length; index++) {
                var source = arguments[index];
                if (source !== null && source !== undefined) {
                    for (var key in source) {
                        if (Object.prototype.hasOwnProperty.call(source, key)) {
                            target[key] = source[key];
                        }
                    }
                }
            }
            return target;
        };
    }
    
    // 为老浏览器添加Array.isArray polyfill
    if (!Array.isArray) {
        Array.isArray = function(arg) {
            return Object.prototype.toString.call(arg) === '[object Array]';
        };
    }
    
    console.log('OM简历生成器 - 浏览器兼容性保障已启用');
})();

// ============ 主数据结构 ============
let resumeData = {
    template: 'classic',
    theme: 'light',
    colorScheme: 'blue',
    fontFamily: 'system',
    fontSize: 100, // 默认字体大小（百分比）
    headerFontSize: 100, // 标题字体大小（百分比）
    contentFontSize: 100, // 内容字体大小（百分比）
    photo: '',
    personal: {
        name: '',
        gender: '',
        birthYear: '',
        phone: '',
        email: '',
        address: '',
        jobObjective: ''
    },
    education: [],
    experience: [],
    projects: [],
    honors: [],
    evaluation: '',
    skills: [],
    customTitles: {
        education: '教育背景',
        experience: '工作经历',
        projects: '项目实践',
        honors: '荣誉证书',
        evaluation: '自我评价'
    },
    // 模块级字体大小设置（百分比）
    moduleFontSizes: {
        personal: 100,
        education: 100,
        experience: 100,
        projects: 100,
        honors: 100,
        skills: 100,
        evaluation: 100
    },
    // 智能缩放开关（可选功能）
    smartScalingEnabled: false,
    // 保持原始字体大小（默认：是）
    keepOriginalFontSize: true
};

let currentSection = 'personal';
const colorSchemes = {
    blue: { primary: '#4A90E2', secondary: '#5B9BD5' },
    green: { primary: '#34C759', secondary: '#5AC87C' },
    purple: { primary: '#AF52DE', secondary: '#C77DE0' },
    red: { primary: '#FF3B30', secondary: '#FF6B62' },
    orange: { primary: '#FF9500', secondary: '#FFAB3D' },
    gray: { primary: '#666666', secondary: '#888888' },
    black: { primary: '#1a1a1a', secondary: '#333333' }
};

const fontFamilies = {
    system: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    serif: "'Noto Serif SC', 'Times New Roman', serif",
    sans: "'Noto Sans SC', Arial, sans-serif"
};

function renderPhoto(photoUrl, borderColor, borderRadius, shadow) {
    if (!photoUrl) return '';
    
    const safeBorderRadius = borderRadius || '4px';
    const safeShadow = shadow || 'none';
    
    return `
        <div style="flex-shrink: 0; display: flex; justify-content: center; align-items: center;">
            <img 
                src="${photoUrl}" 
                style="
                    width: 88px; 
                    height: 123px; 
                    object-fit: cover; 
                    object-position: center;
                    border-radius: ${safeBorderRadius}; 
                    border: ${borderColor ? `2px solid ${borderColor}` : 'none'};
                    box-shadow: ${safeShadow};
                    display: block;
                    flex-shrink: 0;
                "
                onerror="this.style.display='none'; this.parentElement.style.display='none';"
            />
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('OM简历生成器正在初始化...');
    
    try {
        // 检查关键DOM元素是否存在
        const previewContainer = document.getElementById('resumePreview');
        if (!previewContainer) {
            console.error('预览容器元素未找到!');
            return;
        }
        
        // 初始化 - 分步骤容错
        try {
            initEventListeners();
            console.log('事件监听器初始化成功');
        } catch (e) {
            console.error('事件监听器初始化出错:', e);
        }
        
        try {
            loadData();
            console.log('数据加载成功');
        } catch (e) {
            console.error('数据加载出错:', e);
        }
        
        // 确保渲染成功
        try {
            renderPreview();
            console.log('简历预览渲染成功');
        } catch (renderError) {
            console.error('渲染预览出错:', renderError);
        }
        
        try {
            applyTheme();
            applyColorScheme();
            applyFontFamily();
            applyFontSize();
            console.log('样式应用成功');
        } catch (e) {
            console.error('样式应用出错:', e);
        }
        
        console.log('OM简历生成器初始化完成!');
        
    } catch (error) {
        console.error('初始化过程出错:', error);
        // 不显示alert，只是默默继续
    }
});

// 额外的安全保障：确保页面完全加载
window.addEventListener('load', () => {
    console.log('页面完全加载完成');
    try {
        // 如果预览区域是空的，再次尝试渲染
        const previewContainer = document.getElementById('resumePreview');
        if (previewContainer && previewContainer.innerHTML.trim() === '') {
            renderPreview();
        }
    } catch (e) {
        console.error('load事件处理出错:', e);
    }
});

function initEventListeners() {
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.addEventListener('click', () => switchSection(item.dataset.section));
    });

    initPersonalInfoListeners();
    initEducationListeners();
    initExperienceListeners();
    initProjectsListeners();
    initHonorsListeners();
    initEvaluationListeners();
    initSkillsListeners();
    initTemplateListeners();
    initThemeListeners();
    initColorSchemeListeners();
    initFontFamilyListeners();
    initFontSizeListeners();
    initModuleFontListeners();
    initPhotoUploadListeners();
    initExportListeners();
    initHelpListeners();
}

function switchSection(section) {
    currentSection = section;
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === section) {
            item.classList.add('active');
        }
    });
    document.querySelectorAll('.section-content').forEach(content => {
        content.style.display = 'none';
        if (content.id === section + 'Section') {
            content.style.display = 'block';
        }
    });
}

function smartParse(text, type) {
    const result = [];
    const cleanText = text.trim();
    
    const separators = ['\n\n', '\r\n\r\n', '；', ';', '---'];
    let entries = [cleanText];
    
    for (const sep of separators) {
        if (cleanText.includes(sep)) {
            entries = cleanText.split(sep).map(e => e.trim()).filter(e => e);
            break;
        }
    }
    
    if (entries.length === 1) {
        const lines = cleanText.split('\n').map(l => l.trim()).filter(l => l);
        if (lines.length > 2) entries = lines;
    }
    
    entries.forEach(entry => {
        const parsed = parseSingleEntry(entry, type);
        if (parsed && Object.values(parsed).some(v => v)) result.push(parsed);
    });
    
    return result;
}

function parseSingleEntry(text, type) {
    const result = {};
    const lines = text.split('\n').map(l => l.trim()).filter(l => l);
    
    if (type === 'personal') {
        parsePersonalInfo(text, result);
    } else if (type === 'education') {
        extractEducation(text, result);
    } else if (type === 'experience') {
        extractExperience(text, result);
    } else if (type === 'projects') {
        extractProjects(text, result);
    } else if (type === 'honors') {
        extractHonors(text, result);
    }
    
    return result;
}

function parsePersonalInfo(text, result) {
    const namePatterns = [
        /姓[名：:]\s*([^\n\r]+)/,
        /^([\u4e00-\u9fa5]{2,4})(?:先生|女士|小姐)?\s*$/,
        /([\u4e00-\u9fa5]{2,4})(?:先生|女士|小姐)/
    ];
    for (const pattern of namePatterns) {
        const match = text.match(pattern);
        if (match && match[1]) {
            result.name = match[1].trim();
            break;
        }
    }
    
    const birthdayPatterns = [
        /出[生年：:]\s*([^\n\r]+)/,
        /(19\d{2}|20[01]\d)[年.\/-](0?[1-9]|1[0-2])(?:月)?/,
        /(19\d{2}|20[01]\d)(?:年)?/
    ];
    for (const pattern of birthdayPatterns) {
        const match = text.match(pattern);
        if (match) {
            result.birthYear = match[1] && match[2] ? `${match[1]}.${match[2]}` : match[1];
            break;
        }
    }
    
    const phonePatterns = [
        /[手机电话：:]\s*([^\n\r]+)/,
        /(1[3-9]\d{9})/,
        /(\d{7,8})/,
        /(\d{3,4}[-\s]?\d{7,8})/
    ];
    for (const pattern of phonePatterns) {
        const phoneMatch = text.match(pattern);
        if (phoneMatch) {
            let phone = phoneMatch[1] || phoneMatch[0];
            phone = phone.replace(/[-\s]/g, '');
            if (phone.length >= 7) {
                result.phone = phone;
                break;
            }
        }
    }
    
    const emailPatterns = [
        /[邮箱E-mail：:]\s*([^\n\r]+)/i,
        /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/
    ];
    for (const pattern of emailPatterns) {
        const emailMatch = text.match(pattern);
        if (emailMatch) {
            result.email = emailMatch[1] || emailMatch[0];
            break;
        }
    }
    
    const addressPatterns = [
        /[地址住址：:]\s*([^\n\r]+)/,
        /([\u4e00-\u9fa5]{2,}(?:省|市|区|县|镇|村|路|街|号|弄)[^\n\r]{0,20})/
    ];
    for (const pattern of addressPatterns) {
        const addressMatch = text.match(pattern);
        if (addressMatch) {
            result.address = addressMatch[1] || addressMatch[0];
            break;
        }
    }
    
    if (text.includes('男') && !text.includes('女')) result.gender = '男';
    if (text.includes('女') && !text.includes('男')) result.gender = '女';
    
    const jobPatterns = [
        /[求职意向岗位：:]\s*([^\n\r]+)/,
        /意向：?([^\n\r]+)/
    ];
    for (const pattern of jobPatterns) {
        const jobMatch = text.match(pattern);
        if (jobMatch) {
            result.jobObjective = jobMatch[1];
            break;
        }
    }
    
    if (Object.keys(result).length === 0) {
        const lines = text.split(/[\n\r，,；;]/).map(l => l.trim()).filter(l => l);
        for (const line of lines) {
            if (!result.name && line.length <= 4 && /^[\u4e00-\u9fa5]+$/.test(line)) {
                result.name = line;
            } else if (!result.phone && /^1[3-9]\d{9}$/.test(line)) {
                result.phone = line;
            } else if (!result.email && /@/.test(line)) {
                result.email = line;
            } else if (!result.birthYear && /^\d{4}$/.test(line)) {
                result.birthYear = line;
            } else if (!result.address && /(省|市|区|县|镇|村|路|街|号)/.test(line)) {
                result.address = line;
            }
        }
    }
}

function extractEducation(text, result) {
    const schoolKeywords = ['大学', '学院', '学校', '职业', '技术', '师范', '理工', '工业'];
    for (const keyword of schoolKeywords) {
        if (text.includes(keyword)) {
            const schoolMatch = extractEducationItem(text, keyword);
            if (schoolMatch) {
                result.school = schoolMatch;
                break;
            }
        }
    }
    if (!result.school) result.school = extractValueByKey(text, '学校');
    result.major = extractValueByKey(text, '专业') || extractNextLine(text, '专业');
    result.degree = extractValueByKey(text, '学历', '学位');
    extractDateRange(text, result);
    result.description = extractValueByKey(text, '描述', '说明');
}

function extractExperience(text, result) {
    const companyKeywords = ['公司', '集团', '企业', '有限', '股份', '科技', '网络', '信息'];
    for (const keyword of companyKeywords) {
        if (text.includes(keyword)) {
            const companyMatch = extractEducationItem(text, keyword);
            if (companyMatch) {
                result.company = companyMatch;
                break;
            }
        }
    }
    if (!result.company) result.company = extractValueByKey(text, '公司', '企业');
    result.position = extractValueByKey(text, '职位', '岗位', '职务');
    extractDateRange(text, result);
    result.description = extractValueByKey(text, '职责', '工作内容', '描述');
}

function extractProjects(text, result) {
    result.projectName = extractValueByKey(text, '项目名称', '项目名', '项目') || extractNextLine(text, '项目');
    result.role = extractValueByKey(text, '角色', '职责') || '开发者';
    extractDateRange(text, result);
    result.description = extractValueByKey(text, '描述', '说明', '项目介绍') || text;
}

function extractHonors(text, result) {
    result.name = extractValueByKey(text, '荣誉名称', '证书名称', '荣誉', '奖项') || text;
    result.issuer = extractValueByKey(text, '颁发机构', '颁发单位', '颁发');
    extractDateRange(text, result);
    if (!result.date) {
        const dateMatch = text.match(/(\d{4})/);
        if (dateMatch) result.date = dateMatch[0];
    }
    result.description = extractValueByKey(text, '描述', '说明');
}

function extractEducationItem(text, keyword) {
    const patterns = [
        new RegExp(`([^\\n：:]+${keyword}[^\\n]*)`, 'g'),
        new RegExp(`${keyword}[：:]?([^\\n]+)`, 'g')
    ];
    for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) return match[0].trim();
    }
    return null;
}

function extractValueByKey(text, ...keys) {
    for (const key of keys) {
        const pattern = new RegExp(`${key}[：:]\\s*([^\\n]+)`);
        const match = text.match(pattern);
        if (match && match[1]) return match[1].trim();
    }
    return '';
}

function extractNextLine(text, key) {
    const lines = text.split('\n').map(l => l.trim()).filter(l => l);
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes(key) && i + 1 < lines.length) return lines[i + 1];
    }
    return '';
}

function extractDateRange(text, result) {
    const datePatterns = [
        /(\d{4}(?:\.\d{1,2})?)\s*[-~至到]\s*(\d{4}(?:\.\d{1,2})?)/,
        /(\d{4}(?:\.\d{1,2})?)\s*年?\s*[-~至到]\s*(\d{4}(?:\.\d{1,2})?)\s*年?/,
        /(\d{4}(?:\.\d{1,2})?)\s*[-~至到]\s*(至今|现在)/,
        /(\d{4}(?:\.\d{1,2})?)\s*年?\s*[-~至到]\s*(至今|现在)/
    ];
    for (const pattern of datePatterns) {
        const match = text.match(pattern);
        if (match) {
            result.startDate = match[1];
            result.endDate = match[2] || '至今';
            return;
        }
    }
    const yearMatches = text.match(/\d{4}(?:\.\d{1,2})?/g);
    if (yearMatches && yearMatches.length >= 2) {
        result.startDate = yearMatches[0];
        result.endDate = yearMatches[1];
    } else if (yearMatches && yearMatches.length === 1) {
        result.startDate = yearMatches[0];
    }
}

function initPersonalInfoListeners() {
    const fields = ['name', 'gender', 'birthYear', 'phone', 'email', 'address', 'jobObjective'];
    fields.forEach(field => {
        const el = document.getElementById(field);
        if (el) {
            el.addEventListener('input', (e) => {
                resumeData.personal[field] = e.target.value;
                validateField(field, e.target.value);
                saveData();
                renderPreview();
            });
            el.addEventListener('change', (e) => {
                resumeData.personal[field] = e.target.value;
                validateField(field, e.target.value);
                saveData();
                renderPreview();
            });
        }
    });

    const parseBtn = document.getElementById('personalParseBtn');
    const parseText = document.getElementById('personalParseText');
    if (parseBtn && parseText) {
        parseBtn.addEventListener('click', () => {
            const text = parseText.value;
            if (!text.trim()) return;
            
            const parsed = smartParse(text, 'personal');
            if (parsed.length > 0) {
                Object.assign(resumeData.personal, parsed[0]);
                updatePersonalForm();
                saveData();
                renderPreview();
            }
            parseText.value = '';
        });
    }
}

function validateField(field, value) {
    const el = document.getElementById(field);
    if (!el) return;
    el.classList.remove('error', 'valid');
    if (!value) return;
    let isValid = true;
    switch (field) {
        case 'phone':
            isValid = /^1[3-9]\d{9}$/.test(value);
            break;
        case 'email':
            isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            break;
        case 'birthYear':
            isValid = /^\d{4}$/.test(value) && parseInt(value) >= 1950 && parseInt(value) <= 2010;
            break;
    }
    el.classList.add(isValid ? 'valid' : 'error');
}

function updatePersonalForm() {
    Object.keys(resumeData.personal).forEach(key => {
        const el = document.getElementById(key);
        if (el) el.value = resumeData.personal[key];
    });
}

function initEducationListeners() {
    const addBtn = document.getElementById('addEducationBtn');
    if (addBtn) addBtn.addEventListener('click', addEducation);

    const parseBtn = document.getElementById('eduParseBtn');
    const parseText = document.getElementById('eduParseText');
    if (parseBtn && parseText) {
        parseBtn.addEventListener('click', () => {
            const text = parseText.value;
            if (!text.trim()) return;
            
            const parsedList = smartParse(text, 'education');
            parsedList.forEach(item => {
                if (Object.values(item).some(v => v)) resumeData.education.push(item);
            });
            
            if (parsedList.length === 0) {
                const single = parseSingleEntry(text, 'education');
                if (Object.values(single).some(v => v)) resumeData.education.push(single);
            }
            
            renderEducationList();
            saveData();
            renderPreview();
            parseText.value = '';
        });
    }
}

function addEducation() {
    const edu = { school: '', major: '', degree: '', startDate: '', endDate: '', description: '' };
    resumeData.education.push(edu);
    renderEducationList();
    saveData();
    renderPreview();
}

function renderEducationList() {
    const list = document.getElementById('educationList');
    if (!list) return;
    list.innerHTML = resumeData.education.map((edu, index) => `
        <div class="experience-item">
            <div class="school-degree-row">
                <div style="flex: 2;">
                    <input type="text" value="${edu.school || ''}" placeholder="学校名称" 
                           onchange="updateEducation(${index}, 'school', this.value)"
                           oninput="updateEducation(${index}, 'school', this.value)">
                </div>
                <div style="flex: 1;">
                    <input type="text" value="${edu.degree || ''}" placeholder="学历" 
                           class="degree-input"
                           onchange="updateEducation(${index}, 'degree', this.value)"
                           oninput="updateEducation(${index}, 'degree', this.value)">
                </div>
            </div>
            <div class="input-hint">格式参考：北京大学 本科 计算机科学与技术</div>
            <input type="text" value="${edu.major || ''}" placeholder="专业" 
                   onchange="updateEducation(${index}, 'major', this.value)"
                   oninput="updateEducation(${index}, 'major', this.value)">
            <div class="input-hint">如：计算机科学与技术、会计学、机械工程</div>
            <div class="date-range">
                <input type="text" value="${edu.startDate || ''}" placeholder="开始时间" 
                       onchange="updateEducation(${index}, 'startDate', this.value)"
                       oninput="updateEducation(${index}, 'startDate', this.value)">
                <input type="text" value="${edu.endDate || ''}" placeholder="结束时间" 
                       onchange="updateEducation(${index}, 'endDate', this.value)"
                       oninput="updateEducation(${index}, 'endDate', this.value)">
            </div>
            <div class="input-hint">如：2018-09、2022-06</div>
            <textarea placeholder="补充描述（可选）" 
                   onchange="updateEducation(${index}, 'description', this.value)"
                   oninput="updateEducation(${index}, 'description', this.value)">${edu.description || ''}</textarea>
            <div class="input-hint">如：GPA 3.8/4.0、获得国家奖学金、优秀毕业生</div>
            <button class="btn-remove" onclick="removeEducation(${index})">删除</button>
        </div>
    `).join('');
}

function updateEducation(index, field, value) {
    resumeData.education[index][field] = value;
    saveData();
    renderPreview();
}

function removeEducation(index) {
    resumeData.education.splice(index, 1);
    renderEducationList();
    saveData();
    renderPreview();
}

function initExperienceListeners() {
    const addBtn = document.getElementById('addExperienceBtn');
    if (addBtn) addBtn.addEventListener('click', addExperience);

    const parseBtn = document.getElementById('expParseBtn');
    const parseText = document.getElementById('expParseText');
    if (parseBtn && parseText) {
        parseBtn.addEventListener('click', () => {
            const text = parseText.value;
            if (!text.trim()) return;
            
            const parsedList = smartParse(text, 'experience');
            parsedList.forEach(item => {
                if (Object.values(item).some(v => v)) resumeData.experience.push(item);
            });
            
            if (parsedList.length === 0) {
                const single = parseSingleEntry(text, 'experience');
                if (Object.values(single).some(v => v)) resumeData.experience.push(single);
            }
            
            renderExperienceList();
            saveData();
            renderPreview();
            parseText.value = '';
        });
    }
}

function addExperience() {
    const exp = { company: '', position: '', startDate: '', endDate: '', description: '' };
    resumeData.experience.push(exp);
    renderExperienceList();
    saveData();
    renderPreview();
}

function renderExperienceList() {
    const list = document.getElementById('experienceList');
    if (!list) return;
    list.innerHTML = resumeData.experience.map((exp, index) => `
        <div class="experience-item">
            <input type="text" value="${exp.company || ''}" placeholder="公司名称" 
                   onchange="updateExperience(${index}, 'company', this.value)"
                   oninput="updateExperience(${index}, 'company', this.value)">
            <div class="input-hint">如：阿里巴巴、腾讯科技、字节跳动</div>
            <input type="text" value="${exp.position || ''}" placeholder="职位" 
                   onchange="updateExperience(${index}, 'position', this.value)"
                   oninput="updateExperience(${index}, 'position', this.value)">
            <div class="input-hint">如：前端开发工程师、产品经理、运营专员</div>
            <div class="date-range">
                <input type="text" value="${exp.startDate || ''}" placeholder="开始时间" 
                       onchange="updateExperience(${index}, 'startDate', this.value)"
                       oninput="updateExperience(${index}, 'startDate', this.value)">
                <input type="text" value="${exp.endDate || ''}" placeholder="结束时间" 
                       onchange="updateExperience(${index}, 'endDate', this.value)"
                       oninput="updateExperience(${index}, 'endDate', this.value)">
            </div>
            <div class="input-hint">如：2020-07、2023-03</div>
            <textarea placeholder="补充描述（可选）" 
                   onchange="updateExperience(${index}, 'description', this.value)"
                   oninput="updateExperience(${index}, 'description', this.value)">${exp.description || ''}</textarea>
            <div class="input-hint">工作职责和成就，如：负责移动端H5页面开发、优化页面加载速度提升30%</div>
            <button class="btn-remove" onclick="removeExperience(${index})">删除</button>
        </div>
    `).join('');
}

function updateExperience(index, field, value) {
    resumeData.experience[index][field] = value;
    saveData();
    renderPreview();
}

function removeExperience(index) {
    resumeData.experience.splice(index, 1);
    renderExperienceList();
    saveData();
    renderPreview();
}

function initProjectsListeners() {
    const addBtn = document.getElementById('addProjectBtn');
    if (addBtn) addBtn.addEventListener('click', addProject);

    const parseBtn = document.getElementById('projectParseBtn');
    const parseText = document.getElementById('projectParseText');
    if (parseBtn && parseText) {
        parseBtn.addEventListener('click', () => {
            const text = parseText.value;
            if (!text.trim()) return;
            
            const parsedList = smartParse(text, 'projects');
            parsedList.forEach(item => {
                if (Object.values(item).some(v => v)) resumeData.projects.push(item);
            });
            
            if (parsedList.length === 0) {
                const single = parseSingleEntry(text, 'projects');
                if (Object.values(single).some(v => v)) resumeData.projects.push(single);
            }
            
            renderProjectsList();
            saveData();
            renderPreview();
            parseText.value = '';
        });
    }
}

function addProject() {
    const project = { projectName: '', role: '', startDate: '', endDate: '', description: '' };
    resumeData.projects.push(project);
    renderProjectsList();
    saveData();
    renderPreview();
}

function renderProjectsList() {
    const list = document.getElementById('projectsList');
    if (!list) return;
    list.innerHTML = resumeData.projects.map((project, index) => `
        <div class="experience-item">
            <input type="text" value="${project.projectName || ''}" placeholder="项目名称" 
                   onchange="updateProject(${index}, 'projectName', this.value)"
                   oninput="updateProject(${index}, 'projectName', this.value)">
            <div class="input-hint">如：电商平台重构、智能客服系统、数据可视化平台</div>
            <input type="text" value="${project.role || ''}" placeholder="担任角色" 
                   onchange="updateProject(${index}, 'role', this.value)"
                   oninput="updateProject(${index}, 'role', this.value)">
            <div class="input-hint">如：前端负责人、全栈开发、核心开发</div>
            <div class="date-range">
                <input type="text" value="${project.startDate || ''}" placeholder="开始时间" 
                       onchange="updateProject(${index}, 'startDate', this.value)"
                       oninput="updateProject(${index}, 'startDate', this.value)">
                <input type="text" value="${project.endDate || ''}" placeholder="结束时间" 
                       onchange="updateProject(${index}, 'endDate', this.value)"
                       oninput="updateProject(${index}, 'endDate', this.value)">
            </div>
            <div class="input-hint">如：2021-01、2022-12</div>
            <textarea placeholder="项目描述（可选）" 
                   onchange="updateProject(${index}, 'description', this.value)"
                   oninput="updateProject(${index}, 'description', this.value)">${project.description || ''}</textarea>
            <div class="input-hint">项目背景、使用技术、个人贡献和成果，如：使用Vue3+TypeScript重构了首页，提升了20%的加载速度</div>
            <button class="btn-remove" onclick="removeProject(${index})">删除</button>
        </div>
    `).join('');
}

function updateProject(index, field, value) {
    resumeData.projects[index][field] = value;
    saveData();
    renderPreview();
}

function removeProject(index) {
    resumeData.projects.splice(index, 1);
    renderProjectsList();
    saveData();
    renderPreview();
}

function initHonorsListeners() {
    const addBtn = document.getElementById('addHonorBtn');
    if (addBtn) addBtn.addEventListener('click', addHonor);

    const parseBtn = document.getElementById('honorParseBtn');
    const parseText = document.getElementById('honorParseText');
    if (parseBtn && parseText) {
        parseBtn.addEventListener('click', () => {
            const text = parseText.value;
            if (!text.trim()) return;
            
            const parsedList = smartParse(text, 'honors');
            parsedList.forEach(item => {
                if (Object.values(item).some(v => v)) resumeData.honors.push(item);
            });
            
            if (parsedList.length === 0) {
                const single = parseSingleEntry(text, 'honors');
                if (Object.values(single).some(v => v)) resumeData.honors.push(single);
            }
            
            renderHonorsList();
            saveData();
            renderPreview();
            parseText.value = '';
        });
    }
}

function addHonor() {
    const honor = { name: '', issuer: '', date: '', description: '' };
    resumeData.honors.push(honor);
    renderHonorsList();
    saveData();
    renderPreview();
}

function renderHonorsList() {
    const list = document.getElementById('honorsList');
    if (!list) return;
    list.innerHTML = resumeData.honors.map((honor, index) => `
        <div class="experience-item">
            <input type="text" value="${honor.name || ''}" placeholder="荣誉名称" 
                   onchange="updateHonor(${index}, 'name', this.value)"
                   oninput="updateHonor(${index}, 'name', this.value)">
            <div class="input-hint">如：国家奖学金、优秀毕业生、校级一等奖学金</div>
            <input type="text" value="${honor.issuer || ''}" placeholder="颁发机构" 
                   onchange="updateHonor(${index}, 'issuer', this.value)"
                   oninput="updateHonor(${index}, 'issuer', this.value)">
            <div class="input-hint">如：北京大学、教育部、XX公司</div>
            <input type="text" value="${honor.date || honor.startDate || ''}" placeholder="获得时间" 
                   onchange="updateHonor(${index}, 'date', this.value)"
                   oninput="updateHonor(${index}, 'date', this.value)">
            <div class="input-hint">如：2021-12、2022-06</div>
            <textarea placeholder="补充描述（可选）" 
                   onchange="updateHonor(${index}, 'description', this.value)"
                   oninput="updateHonor(${index}, 'description', this.value)">${honor.description || ''}</textarea>
            <div class="input-hint">如：专业排名前2%、连续三年获得</div>
            <button class="btn-remove" onclick="removeHonor(${index})">删除</button>
        </div>
    `).join('');
}

function updateHonor(index, field, value) {
    resumeData.honors[index][field] = value;
    saveData();
    renderPreview();
}

function removeHonor(index) {
    resumeData.honors.splice(index, 1);
    renderHonorsList();
    saveData();
    renderPreview();
}

function initEvaluationListeners() {
    const el = document.getElementById('evaluation');
    if (el) {
        el.addEventListener('input', (e) => {
            resumeData.evaluation = e.target.value;
            saveData();
            renderPreview();
        });
    }

    const parseBtn = document.getElementById('evalParseBtn');
    const parseText = document.getElementById('evalParseText');
    if (parseBtn && parseText) {
        parseBtn.addEventListener('click', () => {
            const text = parseText.value;
            if (!text.trim()) return;
            resumeData.evaluation = text;
            document.getElementById('evaluation').value = text;
            saveData();
            renderPreview();
            parseText.value = '';
        });
    }
}

function initSkillsListeners() {
    const addBtn = document.getElementById('addSkillBtn');
    const skillInput = document.getElementById('skillInput');
    const skillLevel = document.getElementById('skillLevel');
    
    if (addBtn && skillInput) {
        addBtn.addEventListener('click', () => {
            const skill = skillInput.value.trim();
            if (skill) {
                resumeData.skills.push({
                    name: skill,
                    level: skillLevel ? skillLevel.value : '熟悉'
                });
                renderSkillsList();
                saveData();
                renderPreview();
                skillInput.value = '';
            }
        });
    }

    const parseBtn = document.getElementById('skillParseBtn');
    const parseText = document.getElementById('skillParseText');
    if (parseBtn && parseText) {
        parseBtn.addEventListener('click', () => {
            const text = parseText.value;
            if (!text.trim()) return;
            const skills = text.split(/[,，\n、；]/).map(s => s.trim()).filter(s => s);
            skills.forEach(skill => resumeData.skills.push({ name: skill, level: '熟悉' }));
            renderSkillsList();
            saveData();
            renderPreview();
            parseText.value = '';
        });
    }
}

function renderSkillsList() {
    const list = document.getElementById('skillsList');
    if (!list) return;
    list.innerHTML = resumeData.skills.map((skill, index) => `
        <div class="skill-tag">
            ${skill.name}
            <span class="skill-level">${skill.level}</span>
            <span class="remove-skill" onclick="removeSkill(${index})">&times;</span>
        </div>
    `).join('');
}

function removeSkill(index) {
    resumeData.skills.splice(index, 1);
    renderSkillsList();
    saveData();
    renderPreview();
}

function initTemplateListeners() {
    const templates = document.querySelectorAll('.template-item');
    console.log('找到模板数量:', templates.length);
    templates.forEach(item => {
        console.log('绑定模板:', item.dataset.template);
        item.addEventListener('click', () => {
            console.log('模板被点击:', item.dataset.template);
            templates.forEach(t => t.classList.remove('active'));
            item.classList.add('active');
            resumeData.template = item.dataset.template;
            saveData();
            renderPreview();
        });
    });
}

function initThemeListeners() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    resumeData.theme = resumeData.theme === 'light' ? 'dark' : 'light';
    applyTheme();
    saveData();
}

function applyTheme() {
    document.body.classList.remove('dark-theme', 'light-theme');
    document.body.classList.add(resumeData.theme + '-theme');
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) themeToggle.textContent = resumeData.theme === 'light' ? '🌙 深色' : '☀️ 浅色';
}

function initColorSchemeListeners() {
    const colorItems = document.querySelectorAll('.color-item');
    colorItems.forEach(item => {
        item.addEventListener('click', () => {
            colorItems.forEach(c => c.classList.remove('active'));
            item.classList.add('active');
            resumeData.colorScheme = item.dataset.color;
            applyColorScheme();
            saveData();
            renderPreview();
        });
    });
}

function applyColorScheme() {
    const colors = colorSchemes[resumeData.colorScheme];
    document.documentElement.style.setProperty('--primary-color', colors.primary);
    document.documentElement.style.setProperty('--secondary-color', colors.secondary);
}

function initFontFamilyListeners() {
    const fontItems = document.querySelectorAll('.font-item');
    fontItems.forEach(item => {
        item.addEventListener('click', () => {
            fontItems.forEach(f => f.classList.remove('active'));
            item.classList.add('active');
            resumeData.fontFamily = item.dataset.font;
            applyFontFamily();
            saveData();
            renderPreview();
        });
    });
}

function applyFontFamily() {
    const font = fontFamilies[resumeData.fontFamily];
    document.body.style.fontFamily = font;
}

// ============ 字体大小调节 ============
function initFontSizeListeners() {
    // 标题大小控制
    const headerSlider = document.getElementById('headerFontSizeSlider');
    const headerSmallBtn = document.getElementById('headerFontSmall');
    const headerLargeBtn = document.getElementById('headerFontLarge');
    const headerResetBtn = document.getElementById('headerFontReset');
    const headerValueDisplay = document.getElementById('headerFontSizeValue');

    if (headerSlider) {
        // 设置初始值
        headerSlider.value = resumeData.headerFontSize;
        if (headerValueDisplay) headerValueDisplay.textContent = resumeData.headerFontSize + '%';

        // 滑块监听
        headerSlider.addEventListener('input', () => {
            const size = parseInt(headerSlider.value);
            resumeData.headerFontSize = size;
            if (headerValueDisplay) headerValueDisplay.textContent = size + '%';
            applyFontSize();
            saveData();
        });
    }

    if (headerSmallBtn) {
        headerSmallBtn.addEventListener('click', () => {
            let newSize = resumeData.headerFontSize - 5;
            if (newSize < 80) newSize = 80;
            resumeData.headerFontSize = newSize;
            updateFontSizeControls();
            applyFontSize();
            saveData();
        });
    }

    if (headerLargeBtn) {
        headerLargeBtn.addEventListener('click', () => {
            let newSize = resumeData.headerFontSize + 5;
            if (newSize > 140) newSize = 140;
            resumeData.headerFontSize = newSize;
            updateFontSizeControls();
            applyFontSize();
            saveData();
        });
    }

    if (headerResetBtn) {
        headerResetBtn.addEventListener('click', () => {
            resumeData.headerFontSize = 100;
            updateFontSizeControls();
            applyFontSize();
            saveData();
        });
    }

    // 内容大小控制
    const contentSlider = document.getElementById('contentFontSizeSlider');
    const contentSmallBtn = document.getElementById('contentFontSmall');
    const contentLargeBtn = document.getElementById('contentFontLarge');
    const contentResetBtn = document.getElementById('contentFontReset');
    const contentValueDisplay = document.getElementById('contentFontSizeValue');

    if (contentSlider) {
        // 设置初始值
        contentSlider.value = resumeData.contentFontSize;
        if (contentValueDisplay) contentValueDisplay.textContent = resumeData.contentFontSize + '%';

        // 滑块监听
        contentSlider.addEventListener('input', () => {
            const size = parseInt(contentSlider.value);
            resumeData.contentFontSize = size;
            if (contentValueDisplay) contentValueDisplay.textContent = size + '%';
            applyFontSize();
            saveData();
        });
    }

    if (contentSmallBtn) {
        contentSmallBtn.addEventListener('click', () => {
            let newSize = resumeData.contentFontSize - 5;
            if (newSize < 80) newSize = 80;
            resumeData.contentFontSize = newSize;
            updateFontSizeControls();
            applyFontSize();
            saveData();
        });
    }

    if (contentLargeBtn) {
        contentLargeBtn.addEventListener('click', () => {
            let newSize = resumeData.contentFontSize + 5;
            if (newSize > 140) newSize = 140;
            resumeData.contentFontSize = newSize;
            updateFontSizeControls();
            applyFontSize();
            saveData();
        });
    }

    if (contentResetBtn) {
        contentResetBtn.addEventListener('click', () => {
            resumeData.contentFontSize = 100;
            updateFontSizeControls();
            applyFontSize();
            saveData();
        });
    }
}

function updateFontSizeControls() {
    // 标题大小控制
    const headerSlider = document.getElementById('headerFontSizeSlider');
    const headerValueDisplay = document.getElementById('headerFontSizeValue');
    if (headerSlider) headerSlider.value = resumeData.headerFontSize;
    if (headerValueDisplay) headerValueDisplay.textContent = resumeData.headerFontSize + '%';
    
    // 内容大小控制
    const contentSlider = document.getElementById('contentFontSizeSlider');
    const contentValueDisplay = document.getElementById('contentFontSizeValue');
    if (contentSlider) contentSlider.value = resumeData.contentFontSize;
    if (contentValueDisplay) contentValueDisplay.textContent = resumeData.contentFontSize + '%';
}

function applyFontSize() {
    const headerScale = resumeData.headerFontSize / 100;
    const contentScale = resumeData.contentFontSize / 100;
    const resumeContents = document.querySelectorAll('.resume-content');
    
    resumeContents.forEach(content => {
        // 使用CSS变量分别控制标题和内容的字体大小
        content.style.setProperty('--header-font-scale', headerScale);
        content.style.setProperty('--content-font-scale', contentScale);
    });
}

function initPhotoUploadListeners() {
    const uploadBtn = document.getElementById('photoUploadBtn');
    const photoInput = document.getElementById('photoInput');
    const photoPreview = document.getElementById('photoPreview');
    
    if (uploadBtn && photoInput) {
        uploadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            photoInput.click();
        });
        if (photoPreview) {
            photoPreview.addEventListener('click', () => photoInput.click());
        }
        photoInput.addEventListener('change', handlePhotoUpload);
    }
}

function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    // 验证文件类型
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!file.type.startsWith('image/')) {
        console.error('请上传图片文件！');
        return;
    }
    
    // 验证文件大小 (5MB)
    if (file.size > 5 * 1024 * 1024) {
        console.error('图片大小不能超过5MB！');
        return;
    }
    
    try {
        const reader = new FileReader();
        
        reader.onload = function(event) {
            try {
                resumeData.photo = event.target.result;
                
                const photoPreviewEl = document.getElementById('photoPreview');
                if (photoPreviewEl) {
                    photoPreviewEl.style.backgroundImage = `url(${event.target.result})`;
                    photoPreviewEl.classList.add('has-photo');
                }
                
                saveData();
                renderPreview();
                
                console.log('一寸照片已成功上传并处理');
            } catch (error) {
                console.error('照片处理出错:', error);
            }
        };
        
        reader.onerror = function() {
            console.error('图片上传失败，请重试！');
        };
        
        reader.onprogress = function(event) {
            if (event.lengthComputable) {
                // 可以添加进度显示
            }
        };
        
        reader.readAsDataURL(file);
    } catch (error) {
        console.error('照片上传异常:', error);
    }
}

function initExportListeners() {
    const exportPDFBtn = document.getElementById('exportPDFBtn');
    const exportImageBtn = document.getElementById('exportImageBtn');
    const exportPreviewBtn = document.getElementById('exportPreviewBtn');
    if (exportPDFBtn) exportPDFBtn.addEventListener('click', exportToPDF);
    if (exportImageBtn) exportImageBtn.addEventListener('click', exportToImage);
    if (exportPreviewBtn) exportPreviewBtn.addEventListener('click', showExportPreview);
}

function exportToPDF() {
    const preview = document.getElementById('resumePreview');
    if (!preview) return;
    
    showToast('正在导出PDF...', 'info');
    
    // 保存原始状态（用于恢复）
    const originalStyles = {
        overflow: preview.style.overflow,
        height: preview.style.height,
        minHeight: preview.style.minHeight,
        maxHeight: preview.style.maxHeight
    };
    
    // 关键：临时移除预览框的高度限制，让内容完整显示
    preview.style.overflow = 'visible';
    preview.style.height = 'auto';
    preview.style.minHeight = 'auto';
    preview.style.maxHeight = 'none';
    
    // 直接导出预览内容，不做任何字体修改
    const doExport = async () => {
        await new Promise(r => setTimeout(r, 100)); // 等待DOM稳定
        return html2canvas(preview, {
            scale: 2.5, // 高清晰度
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            windowWidth: preview.scrollWidth,
            windowHeight: preview.scrollHeight,
            scrollX: 0,
            scrollY: 0,
            logging: false
        });
    };
    
    doExport().then(finalCanvas => {
        const imgData = finalCanvas.toDataURL('image/png');
        const imgWidth = 210; // A4宽度(mm)
        const imgHeight = (finalCanvas.height * imgWidth) / finalCanvas.width;
        
        const pdf = new jspdf.jsPDF('p', 'mm', 'a4');
        
        // 计算垂直居中位置
        const yOffset = Math.max(0, (297 - imgHeight) / 2);
        
        // 将图片添加到PDF
        pdf.addImage(imgData, 'PNG', 0, yOffset, imgWidth, imgHeight);
        
        // 保存
        pdf.save(`${resumeData.personal.name || 'OM简历'}.pdf`);
        
        // 给用户提示
        if (imgHeight > 297) {
            showToast('PDF导出成功！注意：内容较多，建议适当精简或调小字体', 'info');
        } else {
            showToast('PDF导出成功！与预览完全一致', 'success');
        }
        
        // 恢复预览框原始样式
        preview.style.overflow = originalStyles.overflow;
        preview.style.height = originalStyles.height;
        preview.style.minHeight = originalStyles.minHeight;
        preview.style.maxHeight = originalStyles.maxHeight;
    }).catch(err => {
        console.error('PDF导出失败:', err);
        showToast('PDF导出失败，请重试', 'error');
        
        // 恢复预览框原始样式
        preview.style.overflow = originalStyles.overflow;
        preview.style.height = originalStyles.height;
        preview.style.minHeight = originalStyles.minHeight;
        preview.style.maxHeight = originalStyles.maxHeight;
    });
}

function exportToImage() {
    const preview = document.getElementById('resumePreview');
    if (!preview) return;
    
    showToast('正在导出图片...', 'info');
    
    // 保存原始状态（用于恢复）
    const originalStyles = {
        overflow: preview.style.overflow,
        height: preview.style.height,
        minHeight: preview.style.minHeight,
        maxHeight: preview.style.maxHeight
    };
    
    // 临时移除预览框的高度限制，让内容完整显示
    preview.style.overflow = 'visible';
    preview.style.height = 'auto';
    preview.style.minHeight = 'auto';
    preview.style.maxHeight = 'none';
    
    // 直接导出预览内容，不做任何字体修改
    const doExport = async () => {
        await new Promise(r => setTimeout(r, 100)); // 等待DOM稳定
        return html2canvas(preview, {
            scale: 2, // 高清晰度
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            windowWidth: preview.scrollWidth,
            windowHeight: preview.scrollHeight,
            scrollX: 0,
            scrollY: 0
        });
    };
    
    doExport().then(finalCanvas => {
        const link = document.createElement('a');
        link.download = `${resumeData.personal.name || 'OM简历'}.png`;
        link.href = finalCanvas.toDataURL('image/png');
        link.click();
        
        // 检查内容是否超出A4比例
        const imgWidth = 210;
        const imgHeight = (finalCanvas.height * imgWidth) / finalCanvas.width;
        
        if (imgHeight > 297) {
            showToast('图片保存成功！注意：内容较多，建议适当精简', 'info');
        } else {
            showToast('图片保存成功！与预览完全一致', 'success');
        }
        
        // 恢复预览框原始样式
        preview.style.overflow = originalStyles.overflow;
        preview.style.height = originalStyles.height;
        preview.style.minHeight = originalStyles.minHeight;
        preview.style.maxHeight = originalStyles.maxHeight;
    }).catch(err => {
        console.error('图片导出失败:', err);
        showToast('图片保存失败，请重试', 'error');
        
        // 恢复预览框原始样式
        preview.style.overflow = originalStyles.overflow;
        preview.style.height = originalStyles.height;
        preview.style.minHeight = originalStyles.minHeight;
        preview.style.maxHeight = originalStyles.maxHeight;
    });
}

function adjustFontSize() {
    const preview = document.getElementById('resumePreview');
    if (!preview) return;
    const content = preview.querySelector('.resume-content');
    if (!content) return;
    const maxHeight = 1000;
    let fontSize = 14;
    while (content.scrollHeight > maxHeight && fontSize > 10) {
        fontSize -= 0.5;
        content.style.fontSize = fontSize + 'px';
    }
}

function showToast(message, type = 'info') {
    // 简单的Toast提示
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        font-size: 14px;
        animation: slideIn 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 添加Toast动画样式
if (!document.getElementById('toastStyles')) {
    const style = document.createElement('style');
    style.id = 'toastStyles';
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// ============ 模块字体控制 ============
function initModuleFontListeners() {
    // 初始化智能缩放开关
    const smartScalingToggle = document.getElementById('smartScalingToggle');
    if (smartScalingToggle) {
        smartScalingToggle.checked = resumeData.smartScalingEnabled;
        smartScalingToggle.addEventListener('change', (e) => {
            resumeData.smartScalingEnabled = e.target.checked;
            saveData();
            if (resumeData.smartScalingEnabled) {
                applySmartScaling();
            } else {
                renderPreview();
            }
        });
    }

    // 初始化模块字体滑块
    document.querySelectorAll('.module-font-slider').forEach(slider => {
        const module = slider.dataset.module;
        slider.value = resumeData.moduleFontSizes[module];
        
        // 更新显示值
        const valueDisplay = slider.parentElement.querySelector('.module-font-value');
        if (valueDisplay) {
            valueDisplay.textContent = resumeData.moduleFontSizes[module] + '%';
        }

        slider.addEventListener('input', (e) => {
            const value = parseInt(e.target.value);
            resumeData.moduleFontSizes[module] = value;
            if (valueDisplay) {
                valueDisplay.textContent = value + '%';
            }
            saveData();
            renderPreview();
        });
    });

    // 重置按钮
    const resetBtn = document.getElementById('resetModuleFonts');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetModuleFonts);
    }
}

function resetModuleFonts() {
    Object.keys(resumeData.moduleFontSizes).forEach(module => {
        resumeData.moduleFontSizes[module] = 100;
    });
    
    document.querySelectorAll('.module-font-slider').forEach(slider => {
        const module = slider.dataset.module;
        slider.value = 100;
        const valueDisplay = slider.parentElement.querySelector('.module-font-value');
        if (valueDisplay) {
            valueDisplay.textContent = '100%';
        }
    });
    
    saveData();
    renderPreview();
    showToast('模块字体已重置', 'success');
}

// ============ 智能缩放算法 ============
function estimateModuleContentLength(module) {
    let length = 0;
    switch(module) {
        case 'personal':
            length += (resumeData.personal.name || '').length;
            length += (resumeData.personal.jobObjective || '').length;
            length += (resumeData.personal.phone || '').length;
            length += (resumeData.personal.email || '').length;
            length += (resumeData.personal.address || '').length;
            break;
        case 'education':
            resumeData.education.forEach(edu => {
                length += (edu.school || '').length;
                length += (edu.major || '').length;
                length += (edu.degree || '').length;
                length += (edu.description || '').length;
            });
            break;
        case 'experience':
            resumeData.experience.forEach(exp => {
                length += (exp.company || '').length;
                length += (exp.position || '').length;
                length += (exp.description || '').length;
            });
            break;
        case 'projects':
            resumeData.projects.forEach(proj => {
                length += (proj.projectName || '').length;
                length += (proj.role || '').length;
                length += (proj.description || '').length;
            });
            break;
        case 'honors':
            resumeData.honors.forEach(honor => {
                length += (honor.name || '').length;
                length += (honor.issuer || '').length;
                length += (honor.description || '').length;
            });
            break;
        case 'skills':
            length += resumeData.skills.length * 20;
            break;
        case 'evaluation':
            length += (resumeData.evaluation || '').length;
            break;
    }
    return length;
}

function applySmartScaling() {
    if (!resumeData.smartScalingEnabled) return;

    // 获取所有模块的内容长度
    const modules = ['personal', 'education', 'experience', 'projects', 'honors', 'skills', 'evaluation'];
    const lengths = {};
    let totalLength = 0;

    modules.forEach(module => {
        lengths[module] = estimateModuleContentLength(module);
        totalLength += lengths[module];
    });

    if (totalLength === 0) return;

    // 计算每个模块应该使用的缩放比例
    // 内容多的模块缩小（最多到80%），内容少的模块放大（最多到120%）
    const avgLength = totalLength / modules.length;
    
    modules.forEach(module => {
        const moduleLength = lengths[module];
        if (moduleLength === 0) return;

        // 计算相对比例
        const ratio = moduleLength / avgLength;
        
        // 内容越多，字体越小；内容越少，字体越大
        if (ratio > 1.5) {
            // 内容很多，缩小字体
            resumeData.moduleFontSizes[module] = Math.max(80, 100 - (ratio - 1) * 20);
        } else if (ratio < 0.7) {
            // 内容很少，放大字体
            resumeData.moduleFontSizes[module] = Math.min(120, 100 + (1 - ratio) * 30);
        } else {
            // 内容适中，保持100%
            resumeData.moduleFontSizes[module] = 100;
        }
        
        // 取整
        resumeData.moduleFontSizes[module] = Math.round(resumeData.moduleFontSizes[module]);
    });

    // 更新UI滑块
    document.querySelectorAll('.module-font-slider').forEach(slider => {
        const module = slider.dataset.module;
        slider.value = resumeData.moduleFontSizes[module];
        const valueDisplay = slider.parentElement.querySelector('.module-font-value');
        if (valueDisplay) {
            valueDisplay.textContent = resumeData.moduleFontSizes[module] + '%';
        }
    });

    saveData();
    renderPreview();
    showToast('智能缩放已应用', 'success');
}

// 为特定模块应用字体大小
function getModuleFontScale(module) {
    return resumeData.moduleFontSizes[module] / 100;
}

// ============ 导出预览功能 ============
function showExportPreview() {
    const preview = document.getElementById('resumePreview');
    if (!preview) return;
    
    const modal = document.getElementById('exportPreviewModal');
    const container = document.getElementById('exportPreviewContainer');
    const info = document.getElementById('exportPreviewInfo');
    
    if (!modal || !container || !info) return;
    
    modal.style.display = 'flex';
    info.innerHTML = '正在生成预览...';
    container.innerHTML = '';
    
    showToast('正在生成导出预览...', 'info');
    
    // 保存原始状态（用于恢复）
    const originalStyles = {
        overflow: preview.style.overflow,
        height: preview.style.height,
        minHeight: preview.style.minHeight,
        maxHeight: preview.style.maxHeight
    };
    
    // 临时移除预览框的高度限制，让内容完整显示
    preview.style.overflow = 'visible';
    preview.style.height = 'auto';
    preview.style.minHeight = 'auto';
    preview.style.maxHeight = 'none';
    
    // 直接生成预览，不做任何字体修改
    const doPreview = async () => {
        await new Promise(r => setTimeout(r, 100)); // 等待DOM稳定
        return html2canvas(preview, {
            scale: 1.5,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            windowWidth: preview.scrollWidth,
            windowHeight: preview.scrollHeight,
            scrollX: 0,
            scrollY: 0
        });
    };
    
    doPreview().then(previewCanvas => {
        // 显示预览图片
        container.innerHTML = '';
        const img = document.createElement('img');
        img.src = previewCanvas.toDataURL('image/png');
        img.style.maxWidth = '100%';
        img.style.maxHeight = '60vh';
        img.style.border = '1px solid #e0e0e0';
        container.appendChild(img);
        
        // 检查内容是否超出A4
        const imgWidth = 210;
        const imgHeight = (previewCanvas.height * imgWidth) / previewCanvas.width;
        let infoText = '预览与实际导出一致';
        
        if (imgHeight > 297) {
            infoText += `<br><span style="color: #ff9800;">⚠️ 内容较多，建议适当精简或调小字体</span>`;
        } else {
            infoText += ' - 完美适配';
        }
        
        info.innerHTML = infoText;
        showToast('预览生成成功！', 'success');
        
        // 恢复预览框原始样式
        preview.style.overflow = originalStyles.overflow;
        preview.style.height = originalStyles.height;
        preview.style.minHeight = originalStyles.minHeight;
        preview.style.maxHeight = originalStyles.maxHeight;
    }).catch(err => {
        console.error('预览生成失败:', err);
        info.innerHTML = '预览生成失败，请重试';
        showToast('预览生成失败', 'error');
        
        // 恢复预览框原始样式
        preview.style.overflow = originalStyles.overflow;
        preview.style.height = originalStyles.height;
        preview.style.minHeight = originalStyles.minHeight;
        preview.style.maxHeight = originalStyles.maxHeight;
    });
}

function closeExportPreviewModal() {
    const modal = document.getElementById('exportPreviewModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function confirmExport() {
    closeExportPreviewModal();
    exportToPDF();
}

let currentEditingSection = null;

function editSectionTitle(sectionKey) {
    currentEditingSection = sectionKey;
    const modal = document.getElementById('titleEditModal');
    const input = document.getElementById('editTitleInput');
    
    if (modal && input) {
        input.value = resumeData.customTitles[sectionKey] || '';
        modal.style.display = 'flex';
        input.focus();
    }
}

function closeTitleEditModal() {
    const modal = document.getElementById('titleEditModal');
    if (modal) {
        modal.style.display = 'none';
        currentEditingSection = null;
    }
}

function saveSectionTitle() {
    const input = document.getElementById('editTitleInput');
    if (!input || !currentEditingSection) return;
    
    const newTitle = input.value.trim();
    if (newTitle) {
        resumeData.customTitles[currentEditingSection] = newTitle;
        saveData();
        
        // 更新编辑区的标题显示
        const titleElement = document.getElementById(currentEditingSection + 'Title');
        if (titleElement) {
            titleElement.textContent = newTitle;
        }
        
        // 更新预览区
        renderPreview();
        
        showToast('标题保存成功！', 'success');
    }
    
    closeTitleEditModal();
}

function initHelpListeners() {
    const helpBtn = document.getElementById('helpBtn');
    const closeHelpBtn = document.getElementById('closeHelpBtn');
    const helpModal = document.getElementById('helpModal');
    
    if (helpBtn) {
        helpBtn.addEventListener('click', () => {
            helpModal.style.display = 'flex';
        });
    }
    if (closeHelpBtn) {
        closeHelpBtn.addEventListener('click', () => {
            helpModal.style.display = 'none';
        });
    }
    helpModal.addEventListener('click', (e) => {
        if (e.target === helpModal) {
            helpModal.style.display = 'none';
        }
    });
}

function saveData() {
    localStorage.setItem('omResumeData', JSON.stringify(resumeData));
}

function loadData() {
    try {
        const saved = localStorage.getItem('omResumeData');
        if (saved) {
            try {
                resumeData = JSON.parse(saved);
                
                // 确保所有必需字段存在
        resumeData = {
            template: 'classic',
            theme: 'light',
            colorScheme: 'blue',
            fontFamily: 'system',
            fontSize: 100,
            headerFontSize: 100,
            contentFontSize: 100,
            photo: '',
            personal: { name: '', gender: '', birthYear: '', phone: '', email: '', address: '', jobObjective: '' },
            education: [], experience: [], projects: [], honors: [],
            evaluation: '', skills: [],
            customTitles: {
                education: '教育背景',
                experience: '工作经历',
                projects: '项目实践',
                honors: '荣誉证书',
                evaluation: '自我评价'
            },
            moduleFontSizes: {
                personal: 100,
                education: 100,
                experience: 100,
                projects: 100,
                honors: 100,
                skills: 100,
                evaluation: 100
            },
            smartScalingEnabled: false,
            keepOriginalFontSize: false,
            ...resumeData
        };
                
            } catch (parseError) {
                console.error('数据解析错误:', parseError);
                // 如果数据解析失败，保持默认数据即可
            }
        }
        
        // 逐步更新UI，每个步骤独立容错
        try { updatePersonalForm(); } catch(e){ console.error('更新个人信息出错',e); }
        try { renderEducationList(); } catch(e){ console.error('渲染教育列表出错',e); }
        try { renderExperienceList(); } catch(e){ console.error('渲染工作列表出错',e); }
        try { renderProjectsList(); } catch(e){ console.error('渲染项目列表出错',e); }
        try { renderHonorsList(); } catch(e){ console.error('渲染荣誉列表出错',e); }
        try { renderSkillsList(); } catch(e){ console.error('渲染技能列表出错',e); }
        
        if (resumeData.photo) {
            try {
                const photoPreviewEl = document.getElementById('photoPreview');
                if (photoPreviewEl) {
                    photoPreviewEl.style.backgroundImage = `url(${resumeData.photo})`;
                    photoPreviewEl.classList.add('has-photo');
                }
            } catch(e) { console.error('恢复照片出错',e); }
        }
        
        try {
            const templateItem = document.querySelector(`.template-item[data-template="${resumeData.template}"]`);
            if (templateItem) {
                document.querySelectorAll('.template-item').forEach(t => t.classList.remove('active'));
                templateItem.classList.add('active');
            }
        } catch(e) { console.error('恢复模板选择出错',e); }
        
        try {
            const colorItem = document.querySelector(`.color-item[data-color="${resumeData.colorScheme}"]`);
            if (colorItem) {
                document.querySelectorAll('.color-item').forEach(c => c.classList.remove('active'));
                colorItem.classList.add('active');
            }
        } catch(e) { console.error('恢复配色方案出错',e); }
        
        try {
            const fontItem = document.querySelector(`.font-item[data-font="${resumeData.fontFamily}"]`);
            if (fontItem) {
                document.querySelectorAll('.font-item').forEach(f => f.classList.remove('active'));
                fontItem.classList.add('active');
            }
        } catch(e) { console.error('恢复字体选择出错',e); }

        // 恢复字体大小设置
        try {
            updateFontSizeControls();
        } catch(e) { console.error('恢复字体大小出错',e); }
        
    } catch (generalError) {
        console.error('loadData总体错误:', generalError);
        // 继续执行，不要让一个函数的失败影响整体
    }
}

// 估算内容长度，用于智能调整间距
function estimateContentLength() {
    let totalLength = 0;
    
    // 个人信息
    totalLength += (resumeData.personal.name || '').length;
    totalLength += (resumeData.personal.jobObjective || '').length;
    totalLength += (resumeData.personal.phone || '').length;
    totalLength += (resumeData.personal.email || '').length;
    totalLength += (resumeData.personal.address || '').length;
    
    // 教育经历
    resumeData.education.forEach(edu => {
        totalLength += (edu.school || '').length;
        totalLength += (edu.major || '').length;
        totalLength += (edu.description || '').length;
    });
    
    // 工作经历
    resumeData.experience.forEach(exp => {
        totalLength += (exp.company || '').length;
        totalLength += (exp.position || '').length;
        totalLength += (exp.description || '').length;
    });
    
    // 项目
    resumeData.projects.forEach(proj => {
        totalLength += (proj.projectName || '').length;
        totalLength += (proj.role || '').length;
        totalLength += (proj.description || '').length;
    });
    
    // 其他
    totalLength += resumeData.honors.length * 50;
    totalLength += resumeData.skills.length * 20;
    totalLength += (resumeData.evaluation || '').length;
    
    return totalLength;
}

// 获取智能间距 - 内容少时减小间距，内容多时保持正常间距
function getSmartSpacing(isPersonalInfo = false) {
    const contentLength = estimateContentLength();
    
    // 个人信息区域单独处理，不要太紧凑
    if (isPersonalInfo) {
        return '18px';
    }
    
    // 根据总内容量返回间距
    if (contentLength < 300) return '10px';  // 内容极少
    if (contentLength < 600) return '14px';  // 内容较少
    if (contentLength < 1000) return '18px'; // 内容适中
    return '18px'; // 内容正常
}

// 获取模块底部间距
function getModuleMarginBottom(items, hasLongDescription = false) {
    const contentLength = estimateContentLength();
    
    if (items === 0) return '0';
    if (items === 1 && !hasLongDescription && contentLength < 500) return '12px';
    if (contentLength < 400) return '14px';
    if (contentLength < 800) return '16px';
    return '18px';
}

// 检查是否有长描述
function hasLongDescription(array) {
    return array.some(item => (item.description || '').length > 80);
}

function formatTextWithBreaks(text) {
    if (!text) return '';
    return text.replace(/\n/g, '<br>');
}

function renderPreview() {
    console.log('renderPreview 被调用');
    const preview = document.getElementById('resumePreview');
    if (!preview) {
        console.error('找不到 resumePreview 元素！');
        return;
    }
    console.log('当前模板:', resumeData.template);
    
    const template = resumeData.template;
    let html = '';
    
    switch (template) {
        case 'classic':
            html = renderClassicTemplate();
            break;
        case 'modern':
            html = renderModernTemplate();
            break;
        case 'minimal':
            html = renderMinimalTemplate();
            break;
        case 'creative':
            html = renderCreativeTemplate();
            break;
        case 'professional':
            html = renderProfessionalTemplate();
            break;
        case 'elegant':
            html = renderElegantTemplate();
            break;
        case 'vertical-classic':
            html = renderVerticalClassicTemplate();
            break;
        case 'simple-vertical':
            html = renderSimpleVerticalTemplate();
            break;
        case 'business-vertical':
            html = renderBusinessVerticalTemplate();
            break;
    }
    
    console.log('HTML长度:', html.length);
    preview.innerHTML = html;
    
    // 渲染后立即应用字体大小
    applyFontSize();
    
    console.log('预览已更新！');
}

function renderClassicTemplate() {
    const colors = colorSchemes[resumeData.colorScheme];
    const photoUrl = resumeData.photo;
    
    // 智能间距计算
    const contentLength = estimateContentLength();
    const padding = contentLength < 400 ? '30px' : '35px';
    const personalInfoBottom = contentLength < 400 ? '20px' : '25px';
    
    // 各模块智能间距
    const eduMargin = getModuleMarginBottom(resumeData.education.length, hasLongDescription(resumeData.education));
    const expMargin = getModuleMarginBottom(resumeData.experience.length, hasLongDescription(resumeData.experience));
    const projMargin = getModuleMarginBottom(resumeData.projects.length, hasLongDescription(resumeData.projects));
    const honorMargin = getModuleMarginBottom(resumeData.honors.length, hasLongDescription(resumeData.honors));
    const skillMargin = getModuleMarginBottom(resumeData.skills.length, false);
    const evalMargin = resumeData.evaluation && resumeData.evaluation.length > 50 ? '18px' : '14px';
    
    // 列表项间距
    const itemSpacing = contentLength < 500 ? '10px' : '12px';
    const titleBottom = contentLength < 400 ? '10px' : '12px';
    
    // 获取模块字体缩放
    const personalScale = getModuleFontScale('personal');
    const eduScale = getModuleFontScale('education');
    const expScale = getModuleFontScale('experience');
    const projScale = getModuleFontScale('projects');
    const honorScale = getModuleFontScale('honors');
    const skillScale = getModuleFontScale('skills');
    const evalScale = getModuleFontScale('evaluation');
    
    return `
        <div class="resume-content" style="padding: ${padding}; line-height: 1.6;">
            <div style="font-size: calc(14px * ${personalScale}); display: flex; align-items: flex-start; gap: 20px; margin-bottom: ${personalInfoBottom}; justify-content: flex-start;">
                ${renderPhoto(photoUrl, colors.primary, '4px', 'none')}
                <div style="flex: 1;">
                    <h1 style="font-size: calc(26px * ${personalScale}); margin-bottom: 8px; color: ${colors.primary}; font-weight: 700;">${resumeData.personal.name || '姓名'}</h1>
                    ${resumeData.personal.jobObjective ? `<p style="font-size: calc(15px * ${personalScale}); color: ${colors.primary}; font-weight: 600; margin-bottom: 8px;">${resumeData.personal.jobObjective}</p>` : ''}
                    <div style="color: #666; margin-bottom: 4px;">
                        ${resumeData.personal.gender ? `<span><strong>性别：</strong>${resumeData.personal.gender}</span>` : ''}
                        ${resumeData.personal.gender && (resumeData.personal.birthYear || resumeData.personal.phone || resumeData.personal.email) ? ' | ' : ''}
                        ${resumeData.personal.birthYear ? `<span><strong>出生年份：</strong>${resumeData.personal.birthYear}</span>` : ''}
                        ${resumeData.personal.birthYear && (resumeData.personal.phone || resumeData.personal.email) ? ' | ' : ''}
                        ${resumeData.personal.phone ? `<span><strong>手机号：</strong>${resumeData.personal.phone}</span>` : ''}
                        ${resumeData.personal.phone && resumeData.personal.email ? ' | ' : ''}
                        ${resumeData.personal.email ? `<span><strong>邮箱：</strong>${resumeData.personal.email}</span>` : ''}
                    </div>
                    ${resumeData.personal.address ? `<div style="color: #666; margin-top: 0;"><strong>地址：</strong>${resumeData.personal.address}</div>` : ''}
                </div>
            </div>
            
            ${resumeData.education.length > 0 ? `
                <div style="font-size: calc(14px * ${eduScale}); margin-bottom: ${eduMargin};">
                    <h3 style="font-size: calc(18px * ${eduScale}); border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 4px; margin-bottom: ${titleBottom}; color: ${colors.primary};">${resumeData.customTitles.education}</h3>
                    ${resumeData.education.map(edu => `
                        <div style="margin-bottom: ${itemSpacing};">
                            <div style="display: flex; justify-content: space-between;">
                                <div>
                                    <strong>${edu.school || '学校'}</strong>
                                    ${edu.degree ? `<span style="color: #666; margin-left: 8px; font-weight: normal;">${edu.degree}</span>` : ''}
                                </div>
                                <span>${edu.startDate || ''} ${edu.endDate ? `- ${edu.endDate}` : ''}</span>
                            </div>
                            ${edu.major ? `<p style="margin: 3px 0;">${edu.major}</p>` : ''}
                            ${edu.description ? `<p style="color: #666; white-space: pre-wrap; line-height: 1.6;">${formatTextWithBreaks(edu.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.experience.length > 0 ? `
                <div style="font-size: calc(14px * ${expScale}); margin-bottom: ${expMargin};">
                    <h3 style="font-size: calc(18px * ${expScale}); border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 4px; margin-bottom: ${titleBottom}; color: ${colors.primary};">${resumeData.customTitles.experience}</h3>
                    ${resumeData.experience.map(exp => `
                        <div style="margin-bottom: ${itemSpacing};">
                            <div style="display: flex; justify-content: space-between;">
                                <strong>${exp.company || '公司'}</strong>
                                <span>${exp.startDate || ''} ${exp.endDate ? `- ${exp.endDate}` : ''}</span>
                            </div>
                            <p style="margin: 3px 0;">${exp.position || ''}</p>
                            ${exp.description ? `<p style="color: #666; white-space: pre-wrap; line-height: 1.6;">${formatTextWithBreaks(exp.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.projects.length > 0 ? `
                <div style="font-size: calc(14px * ${projScale}); margin-bottom: ${projMargin};">
                    <h3 style="font-size: calc(18px * ${projScale}); border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 4px; margin-bottom: ${titleBottom}; color: ${colors.primary};">${resumeData.customTitles.projects}</h3>
                    ${resumeData.projects.map(project => `
                        <div style="margin-bottom: ${itemSpacing};">
                            <div style="display: flex; justify-content: space-between;">
                                <strong>${project.projectName || '项目名称'}</strong>
                                <span>${project.startDate || ''} ${project.endDate ? `- ${project.endDate}` : ''}</span>
                            </div>
                            <p style="margin: 3px 0;">${project.role || ''}</p>
                            ${project.description ? `<p style="color: #666; white-space: pre-wrap; line-height: 1.6;">${formatTextWithBreaks(project.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.honors.length > 0 ? `
                <div style="font-size: calc(14px * ${honorScale}); margin-bottom: ${honorMargin};">
                    <h3 style="font-size: calc(18px * ${honorScale}); border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 4px; margin-bottom: ${titleBottom}; color: ${colors.primary};">${resumeData.customTitles.honors}</h3>
                    ${resumeData.honors.map(honor => `
                        <div style="margin-bottom: ${itemSpacing};">
                            <div style="display: flex; justify-content: space-between;">
                                <strong>${honor.name || '荣誉名称'}</strong>
                                <span>${honor.date || honor.startDate || ''}</span>
                            </div>
                            ${honor.issuer ? `<p style="margin: 3px 0;">${honor.issuer}</p>` : ''}
                            ${honor.description ? `<p style="color: #666; white-space: pre-wrap; line-height: 1.6;">${formatTextWithBreaks(honor.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.skills.length > 0 ? `
                <div style="font-size: calc(14px * ${skillScale}); margin-bottom: ${skillMargin};">
                    <h3 style="font-size: calc(18px * ${skillScale}); border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 4px; margin-bottom: ${titleBottom}; color: ${colors.primary};">技能证书</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 7px;">
                        ${resumeData.skills.map(skill => `
                            <span style="background: ${colors.primary}20; color: ${colors.primary}; padding: 3px 10px; border-radius: 3px;">${skill.name} ${skill.level ? `<span style="opacity: 0.7;">· ${skill.level}</span>` : ''}</span>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
            
            ${resumeData.evaluation ? `
                <div style="font-size: calc(14px * ${evalScale}); margin-bottom: ${evalMargin};">
                    <h3 style="font-size: calc(18px * ${evalScale}); border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 4px; margin-bottom: ${titleBottom}; color: ${colors.primary};">${resumeData.customTitles.evaluation}</h3>
                    <p style="white-space: pre-wrap; line-height: 1.6;">${formatTextWithBreaks(resumeData.evaluation)}</p>
                </div>
            ` : ''}
        </div>
    `;
}

function renderModernTemplate() {
    const colors = colorSchemes[resumeData.colorScheme];
    const photoUrl = resumeData.photo;
    return `
        <div class="resume-content" style="display: flex; min-height: 100%; font-size: 14px; line-height: 1.6;">
            <div style="width: 35%; background: ${colors.primary}; color: white; padding: 30px 20px;">
                ${photoUrl ? `
                    <div style="text-align: center; margin-bottom: 15px; display: flex; justify-content: center;">
                        ${renderPhoto(photoUrl, 'white', '4px', 'none')}
                    </div>
                ` : ''}
                <h2 style="text-align: center; margin-bottom: 15px; font-size: 22px;">${resumeData.personal.name || '姓名'}</h2>
                ${resumeData.personal.jobObjective ? `<p style="text-align: center; opacity: 0.9; margin-bottom: 18px; font-size: 14px;">${resumeData.personal.jobObjective}</p>` : ''}
                ${resumeData.personal.phone ? `<p style="font-size: 12px; margin-bottom: 6px; line-height: 1.5;"><strong>手机号：</strong>${resumeData.personal.phone}</p>` : ''}
                ${resumeData.personal.email ? `<p style="font-size: 12px; margin-bottom: 6px; line-height: 1.5;"><strong>邮箱：</strong>${resumeData.personal.email}</p>` : ''}
                ${resumeData.personal.address ? `<p style="font-size: 12px; line-height: 1.5;"><strong>地址：</strong>${resumeData.personal.address}</p>` : ''}
                
                ${resumeData.skills.length > 0 ? `
                    <div style="margin-top: 28px;">
                        <h3 style="border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 7px; margin-bottom: 12px; font-size: 15px;">技能</h3>
                        ${resumeData.skills.map(skill => `<p style="font-size: 12px; margin-bottom: 4px; line-height: 1.5;">• ${skill.name}</p>`).join('')}
                    </div>
                ` : ''}
            </div>
            <div style="width: 65%; padding: 28px;">
                ${resumeData.education.length > 0 ? `
                    <div style="margin-bottom: 18px;">
                        <h3 style="color: ${colors.primary}; border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 4px; margin-bottom: 10px; font-size: 15px;">教育背景</h3>
                        ${resumeData.education.map(edu => `
                            <div style="margin-top: 8px;">
                                <div style="display: flex; justify-content: space-between;">
                                    <strong>${edu.school || '学校'}</strong>
                                    <span style="color: #666; font-size: 12px;">${edu.startDate || ''} ${edu.endDate ? `- ${edu.endDate}` : ''}</span>
                                </div>
                                <p style="color: #666; margin: 3px 0;">${edu.major || ''} ${edu.degree || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${resumeData.experience.length > 0 ? `
                    <div style="margin-bottom: 18px;">
                        <h3 style="color: ${colors.primary}; border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 4px; margin-bottom: 10px; font-size: 15px;">工作经历</h3>
                        ${resumeData.experience.map(exp => `
                            <div style="margin-top: 8px;">
                                <div style="display: flex; justify-content: space-between;">
                                    <strong>${exp.company || '公司'}</strong>
                                    <span style="color: #666; font-size: 12px;">${exp.startDate || ''} ${exp.endDate ? `- ${exp.endDate}` : ''}</span>
                                </div>
                                <p style="margin: 3px 0;">${exp.position || ''}</p>
                                ${exp.description ? `<p style="color: #666; font-size: 12px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(exp.description)}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${resumeData.projects.length > 0 ? `
                    <div style="margin-bottom: 18px;">
                        <h3 style="color: ${colors.primary}; border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 4px; margin-bottom: 10px; font-size: 15px;">项目实践</h3>
                        ${resumeData.projects.map(project => `
                            <div style="margin-top: 8px;">
                                <div style="display: flex; justify-content: space-between;">
                                    <strong>${project.projectName || '项目名称'}</strong>
                                    <span style="color: #666; font-size: 12px;">${project.startDate || ''} ${project.endDate ? `- ${project.endDate}` : ''}</span>
                                </div>
                                <p style="margin: 3px 0;">${project.role || ''}</p>
                                ${project.description ? `<p style="color: #666; font-size: 12px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(project.description)}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${resumeData.honors.length > 0 ? `
                    <div style="margin-bottom: 18px;">
                        <h3 style="color: ${colors.primary}; border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 4px; margin-bottom: 10px; font-size: 15px;">荣誉证书</h3>
                        ${resumeData.honors.map(honor => `
                            <div style="margin-top: 8px;">
                                <div style="display: flex; justify-content: space-between;">
                                    <strong>${honor.name || '荣誉名称'}</strong>
                                    <span style="color: #666; font-size: 12px;">${honor.date || honor.startDate || ''}</span>
                                </div>
                                ${honor.issuer ? `<p style="margin: 3px 0;">${honor.issuer}</p>` : ''}
                                ${honor.description ? `<p style="color: #666; font-size: 12px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(honor.description)}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${resumeData.evaluation ? `
                    <div style="margin-bottom: 18px;">
                        <h3 style="color: ${colors.primary}; border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 4px; margin-bottom: 10px; font-size: 15px;">自我评价</h3>
                        <p style="margin-top: 8px; white-space: pre-wrap; line-height: 1.6; font-size: 13px;">${formatTextWithBreaks(resumeData.evaluation)}</p>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

function renderMinimalTemplate() {
    const colors = colorSchemes[resumeData.colorScheme];
    const photoUrl = resumeData.photo;
    return `
        <div class="resume-content" style="padding: 35px; font-size: 14px; line-height: 1.6;">
            <div style="display: flex; align-items: flex-start; gap: 20px; margin-bottom: 25px; justify-content: flex-start;">
                ${renderPhoto(photoUrl, colors.primary, '4px', 'none')}
                <div style="flex: 1;">
                    <h1 style="font-size: 26px; font-weight: 300; margin-bottom: 8px; color: ${colors.primary};">${resumeData.personal.name || '姓名'}</h1>
                    ${resumeData.personal.jobObjective ? `<p style="color: ${colors.primary}; font-weight: 500; margin-bottom: 8px; font-size: 15px;">${resumeData.personal.jobObjective}</p>` : ''}
                    <div style="color: #888; font-size: 13px;">
                        ${resumeData.personal.phone ? `<span><strong>手机号：</strong>${resumeData.personal.phone}</span>` : ''}
                        ${resumeData.personal.phone && (resumeData.personal.email || resumeData.personal.address) ? ' · ' : ''}
                        ${resumeData.personal.email ? `<span><strong>邮箱：</strong>${resumeData.personal.email}</span>` : ''}
                        ${resumeData.personal.email && resumeData.personal.address ? ' · ' : ''}
                        ${resumeData.personal.address ? `<span><strong>地址：</strong>${resumeData.personal.address}</span>` : ''}
                    </div>
                </div>
            </div>
            
            ${resumeData.education.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; color: #444;">教育背景</h3>
                    ${resumeData.education.map(edu => `
                        <div style="margin-bottom: 12px;">
                            <div style="display: flex; justify-content: space-between;">
                                <span><strong>${edu.school || '学校'}</strong> · ${edu.major || ''}</span>
                                <span style="color: #888; font-size: 12px;">${edu.startDate || ''} ${edu.endDate ? `- ${edu.endDate}` : ''}</span>
                            </div>
                            ${edu.degree ? `<p style="color: #666; margin-top: 3px; font-size: 13px;">${edu.degree}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.experience.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; color: #444;">工作经历</h3>
                    ${resumeData.experience.map(exp => `
                        <div style="margin-bottom: 12px;">
                            <div style="display: flex; justify-content: space-between;">
                                <span><strong>${exp.company || '公司'}</strong> · ${exp.position || ''}</span>
                                <span style="color: #888; font-size: 12px;">${exp.startDate || ''} ${exp.endDate ? `- ${exp.endDate}` : ''}</span>
                            </div>
                            ${exp.description ? `<p style="color: #666; margin-top: 4px; white-space: pre-wrap; line-height: 1.5; font-size: 13px;">${formatTextWithBreaks(exp.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.projects.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; color: #444;">项目实践</h3>
                    ${resumeData.projects.map(project => `
                        <div style="margin-bottom: 12px;">
                            <div style="display: flex; justify-content: space-between;">
                                <span><strong>${project.projectName || '项目名称'}</strong> · ${project.role || ''}</span>
                                <span style="color: #888; font-size: 12px;">${project.startDate || ''} ${project.endDate ? `- ${project.endDate}` : ''}</span>
                            </div>
                            ${project.description ? `<p style="color: #666; margin-top: 4px; white-space: pre-wrap; line-height: 1.5; font-size: 13px;">${formatTextWithBreaks(project.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.honors.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; color: #444;">荣誉证书</h3>
                    ${resumeData.honors.map(honor => `
                        <div style="margin-bottom: 12px;">
                            <div style="display: flex; justify-content: space-between;">
                                <span><strong>${honor.name || '荣誉名称'}</strong> ${honor.issuer ? ' · ' + honor.issuer : ''}</span>
                                <span style="color: #888; font-size: 12px;">${honor.date || honor.startDate || ''}</span>
                            </div>
                            ${honor.description ? `<p style="color: #666; margin-top: 4px; white-space: pre-wrap; line-height: 1.5; font-size: 13px;">${formatTextWithBreaks(honor.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.skills.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; color: #444;">技能</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                        ${resumeData.skills.map(skill => `
                            <span style="border: 1px solid ${colors.primary}40; padding: 4px 12px; font-size: 13px;">${skill.name}</span>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
            
            ${resumeData.evaluation ? `
                <div style="margin-bottom: 22px;">
                    <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; color: #444;">自我评价</h3>
                    <p style="white-space: pre-wrap; line-height: 1.6; font-size: 13px;">${formatTextWithBreaks(resumeData.evaluation)}</p>
                </div>
            ` : ''}
        </div>
    `;
}

function renderCreativeTemplate() {
    const colors = colorSchemes[resumeData.colorScheme];
    const photoUrl = resumeData.photo;
    return `
        <div class="resume-content" style="padding: 0; font-size: 14px; line-height: 1.6;">
            <div style="background: ${colors.primary}; color: white; padding: 28px; display: flex; align-items: center; gap: 20px; justify-content: flex-start;">
                ${renderPhoto(photoUrl, 'white', '4px', 'none')}
                <div style="flex: 1;">
                    <h1 style="font-size: 24px; margin-bottom: 5px;">${resumeData.personal.name || '姓名'}</h1>
                    ${resumeData.personal.jobObjective ? `<p style="opacity: 0.9; font-size: 15px;">${resumeData.personal.jobObjective}</p>` : ''}
                    <div style="margin-top: 12px; display: flex; gap: 18px; font-size: 12px; flex-wrap: wrap;">
                        ${resumeData.personal.phone ? `<span><strong>手机号：</strong>${resumeData.personal.phone}</span>` : ''}
                        ${resumeData.personal.email ? `<span><strong>邮箱：</strong>${resumeData.personal.email}</span>` : ''}
                    </div>
                    ${resumeData.personal.address ? `<div style="margin-top: 8px; font-size: 12px;"><strong>地址：</strong>${resumeData.personal.address}</div>` : ''}
                </div>
            </div>
            <div style="padding: 22px;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 18px;">
                    <div>
                        ${resumeData.education.length > 0 ? `
                            <div style="margin-bottom: 22px;">
                                <h3 style="color: ${colors.primary}; margin-bottom: 12px; font-size: 15px;">教育背景</h3>
                                ${resumeData.education.map(edu => `
                                    <div style="background: ${colors.primary}10; padding: 12px; border-radius: 6px; margin-bottom: 8px;">
                                        <strong>${edu.school || '学校'}</strong>
                                        <p style="color: #666; margin-top: 4px; font-size: 13px;">${edu.major || ''} ${edu.degree || ''}</p>
                                        <p style="color: #888; font-size: 12px;">${edu.startDate || ''} ${edu.endDate ? `- ${edu.endDate}` : ''}</p>
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}
                        
                        ${resumeData.experience.length > 0 ? `
                            <div>
                                <h3 style="color: ${colors.primary}; margin-bottom: 12px; font-size: 15px;">工作经历</h3>
                                ${resumeData.experience.map(exp => `
                                    <div style="background: ${colors.primary}10; padding: 12px; border-radius: 6px; margin-bottom: 8px;">
                                        <strong>${exp.company || '公司'}</strong>
                                        <p style="color: #666; margin-top: 4px; font-size: 13px;">${exp.position || ''}</p>
                                        <p style="color: #888; font-size: 12px;">${exp.startDate || ''} ${exp.endDate ? `- ${exp.endDate}` : ''}</p>
                                        ${exp.description ? `<p style="color: #666; margin-top: 6px; white-space: pre-wrap; line-height: 1.5; font-size: 13px;">${formatTextWithBreaks(exp.description)}</p>` : ''}
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}
                        
                        ${resumeData.projects.length > 0 ? `
                            <div style="margin-top: 22px;">
                                <h3 style="color: ${colors.primary}; margin-bottom: 12px; font-size: 15px;">项目实践</h3>
                                ${resumeData.projects.map(project => `
                                    <div style="background: ${colors.primary}10; padding: 12px; border-radius: 6px; margin-bottom: 8px;">
                                        <strong>${project.projectName || '项目名称'}</strong>
                                        <p style="color: #666; margin-top: 4px; font-size: 13px;">${project.role || ''}</p>
                                        <p style="color: #888; font-size: 12px;">${project.startDate || ''} ${project.endDate ? `- ${project.endDate}` : ''}</p>
                                        ${project.description ? `<p style="color: #666; margin-top: 6px; white-space: pre-wrap; line-height: 1.5; font-size: 13px;">${formatTextWithBreaks(project.description)}</p>` : ''}
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}
                        
                        ${resumeData.honors.length > 0 ? `
                            <div style="margin-top: 22px;">
                                <h3 style="color: ${colors.primary}; margin-bottom: 12px; font-size: 15px;">荣誉证书</h3>
                                ${resumeData.honors.map(honor => `
                                    <div style="background: ${colors.primary}10; padding: 12px; border-radius: 6px; margin-bottom: 8px;">
                                        <strong>${honor.name || '荣誉名称'}</strong>
                                        ${honor.issuer ? `<p style="color: #666; margin-top: 4px; font-size: 13px;">${honor.issuer}</p>` : ''}
                                        <p style="color: #888; font-size: 12px;">${honor.date || honor.startDate || ''}</p>
                                        ${honor.description ? `<p style="color: #666; margin-top: 6px; white-space: pre-wrap; line-height: 1.5; font-size: 13px;">${formatTextWithBreaks(honor.description)}</p>` : ''}
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}
                    </div>
                    <div>
                        ${resumeData.skills.length > 0 ? `
                            <div style="margin-bottom: 22px;">
                                <h3 style="color: ${colors.primary}; margin-bottom: 12px; font-size: 15px;">技能</h3>
                                <div style="display: flex; flex-wrap: wrap; gap: 7px;">
                                    ${resumeData.skills.map(skill => `
                                        <span style="background: ${colors.primary}; color: white; padding: 5px 12px; border-radius: 18px; font-size: 12px;">${skill.name}</span>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                        
                        ${resumeData.evaluation ? `
                            <div>
                                <h3 style="color: ${colors.primary}; margin-bottom: 12px; font-size: 15px;">自我评价</h3>
                                <div style="background: ${colors.primary}10; padding: 12px; border-radius: 6px;">
                                    <p style="color: #444; white-space: pre-wrap; line-height: 1.6; font-size: 13px;">${formatTextWithBreaks(resumeData.evaluation)}</p>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderProfessionalTemplate() {
    const colors = colorSchemes[resumeData.colorScheme];
    const photoUrl = resumeData.photo;
    return `
        <div class="resume-content" style="padding: 32px; font-size: 14px; line-height: 1.6;">
            <div style="display: flex; align-items: flex-start; gap: 20px; margin-bottom: 28px; justify-content: flex-start;">
                ${renderPhoto(photoUrl, colors.primary, '4px', 'none')}
                <div style="border-left: 3px solid ${colors.primary}; padding-left: 18px; flex: 1;">
                    <h1 style="font-size: 26px; color: #202124; margin-bottom: 4px;">${resumeData.personal.name || '姓名'}</h1>
                    ${resumeData.personal.jobObjective ? `<p style="color: ${colors.primary}; margin-top: 8px; font-weight: 500; font-size: 15px;">${resumeData.personal.jobObjective}</p>` : ''}
                    <div style="color: #5f6368; font-size: 13px;">
                        ${resumeData.personal.phone ? `<span><strong>手机号：</strong>${resumeData.personal.phone}</span>` : ''}
                        ${resumeData.personal.phone && (resumeData.personal.email || resumeData.personal.address) ? ' | ' : ''}
                        ${resumeData.personal.email ? `<span><strong>邮箱：</strong>${resumeData.personal.email}</span>` : ''}
                        ${resumeData.personal.email && resumeData.personal.address ? ' | ' : ''}
                        ${resumeData.personal.address ? `<span><strong>地址：</strong>${resumeData.personal.address}</span>` : ''}
                    </div>
                </div>
            </div>
            
            ${resumeData.education.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h2 style="color: ${colors.primary}; border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 6px; margin-bottom: 12px; font-size: 15px;">教育背景</h2>
                    ${resumeData.education.map(edu => `
                        <div style="margin-bottom: 12px;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong>${edu.school || '学校'}</strong>
                                <span style="color: #5f6368; font-size: 12px;">${edu.startDate || ''} ${edu.endDate ? `- ${edu.endDate}` : ''}</span>
                            </div>
                            <p style="margin-top: 4px; color: #5f6368; font-size: 13px;">${edu.major || ''} ${edu.degree || ''}</p>
                            ${edu.description ? `<p style="color: #666; white-space: pre-wrap; line-height: 1.5; font-size: 13px;">${formatTextWithBreaks(edu.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.experience.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h2 style="color: ${colors.primary}; border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 6px; margin-bottom: 12px; font-size: 15px;">工作经历</h2>
                    ${resumeData.experience.map(exp => `
                        <div style="margin-bottom: 12px;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong>${exp.company || '公司'}</strong>
                                <span style="color: #5f6368; font-size: 12px;">${exp.startDate || ''} ${exp.endDate ? `- ${exp.endDate}` : ''}</span>
                            </div>
                            <p style="margin-top: 4px; font-weight: 500; font-size: 13px;">${exp.position || ''}</p>
                            ${exp.description ? `<p style="color: #666; white-space: pre-wrap; line-height: 1.5; font-size: 13px;">${formatTextWithBreaks(exp.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.projects.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h2 style="color: ${colors.primary}; border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 6px; margin-bottom: 12px; font-size: 15px;">项目实践</h2>
                    ${resumeData.projects.map(project => `
                        <div style="margin-bottom: 12px;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong>${project.projectName || '项目名称'}</strong>
                                <span style="color: #5f6368; font-size: 12px;">${project.startDate || ''} ${project.endDate ? `- ${project.endDate}` : ''}</span>
                            </div>
                            <p style="margin-top: 4px; font-weight: 500; font-size: 13px;">${project.role || ''}</p>
                            ${project.description ? `<p style="color: #666; white-space: pre-wrap; line-height: 1.5; font-size: 13px;">${formatTextWithBreaks(project.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.honors.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h2 style="color: ${colors.primary}; border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 6px; margin-bottom: 12px; font-size: 15px;">荣誉证书</h2>
                    ${resumeData.honors.map(honor => `
                        <div style="margin-bottom: 12px;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong>${honor.name || '荣誉名称'}</strong>
                                <span style="color: #5f6368; font-size: 12px;">${honor.date || honor.startDate || ''}</span>
                            </div>
                            ${honor.issuer ? `<p style="margin-top: 4px; font-size: 13px;">${honor.issuer}</p>` : ''}
                            ${honor.description ? `<p style="color: #666; white-space: pre-wrap; line-height: 1.5; font-size: 13px;">${formatTextWithBreaks(honor.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.skills.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h2 style="color: ${colors.primary}; border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 6px; margin-bottom: 12px; font-size: 15px;">技能</h2>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                        ${resumeData.skills.map(skill => `
                            <span style="background: ${colors.primary}15; color: ${colors.primary}; padding: 5px 14px; border-radius: 4px; font-weight: 500; font-size: 13px;">${skill.name} ${skill.level ? `<span style="opacity: 0.7;">· ${skill.level}</span>` : ''}</span>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
            
            ${resumeData.evaluation ? `
                <div style="margin-bottom: 22px;">
                    <h2 style="color: ${colors.primary}; border-bottom: 1.5px solid ${colors.primary}; padding-bottom: 6px; margin-bottom: 12px; font-size: 15px;">自我评价</h2>
                    <p style="white-space: pre-wrap; line-height: 1.6; font-size: 13px;">${formatTextWithBreaks(resumeData.evaluation)}</p>
                </div>
            ` : ''}
        </div>
    `;
}

function renderElegantTemplate() {
    const colors = colorSchemes[resumeData.colorScheme];
    const photoUrl = resumeData.photo;
    return `
        <div class="resume-content" style="padding: 32px; font-size: 14px; line-height: 1.6;">
            <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 32px; padding-bottom: 22px; border-bottom: 2px solid ${colors.primary}30;">
                ${renderPhoto(photoUrl, colors.primary, '4px', 'none')}
                <div style="flex: 1; text-align: center;">
                    <h1 style="font-size: 26px; margin-bottom: 6px; color: #333; font-weight: 300;">${resumeData.personal.name || '姓名'}</h1>
                    ${resumeData.personal.jobObjective ? `<p style="font-size: 15px; color: ${colors.primary}; font-weight: 500; margin-bottom: 10px; letter-spacing: 1px;">${resumeData.personal.jobObjective}</p>` : ''}
                    <div style="display: flex; justify-content: center; gap: 18px; flex-wrap: wrap; color: #666; font-size: 13px;">
                        ${resumeData.personal.gender ? `<span><strong>性别：</strong>${resumeData.personal.gender}</span>` : ''}
                        ${resumeData.personal.birthYear ? `<span><strong>出生年份：</strong>${resumeData.personal.birthYear}</span>` : ''}
                        ${resumeData.personal.phone ? `<span><strong>手机号：</strong>${resumeData.personal.phone}</span>` : ''}
                        ${resumeData.personal.email ? `<span><strong>邮箱：</strong>${resumeData.personal.email}</span>` : ''}
                    </div>
                    ${resumeData.personal.address ? `<p style="margin-top: 6px; margin-bottom: 0; font-size: 13px; color: #666;"><strong>地址：</strong>${resumeData.personal.address}</p>` : ''}
                </div>
            </div>
            
            ${resumeData.education.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h3 style="color: ${colors.primary}; font-size: 15px; margin-bottom: 12px; font-weight: 500; letter-spacing: 1px;">教育背景</h3>
                    ${resumeData.education.map(edu => `
                        <div style="margin-bottom: 12px; padding-left: 12px; border-left: 3px solid ${colors.primary}40;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong style="color: #333;">${edu.school || '学校'}</strong>
                                <span style="color: #888; font-size: 12px;">${edu.startDate || ''} ${edu.endDate ? `- ${edu.endDate}` : ''}</span>
                            </div>
                            <p style="margin-top: 4px; color: #666; font-size: 13px;">${edu.major || ''} ${edu.degree || ''}</p>
                            ${edu.description ? `<p style="margin-top: 4px; color: #777; font-size: 13px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(edu.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.experience.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h3 style="color: ${colors.primary}; font-size: 15px; margin-bottom: 12px; font-weight: 500; letter-spacing: 1px;">工作经历</h3>
                    ${resumeData.experience.map(exp => `
                        <div style="margin-bottom: 12px; padding-left: 12px; border-left: 3px solid ${colors.primary}40;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong style="color: #333;">${exp.company || '公司'}</strong>
                                <span style="color: #888; font-size: 12px;">${exp.startDate || ''} ${exp.endDate ? `- ${exp.endDate}` : ''}</span>
                            </div>
                            <p style="margin-top: 4px; color: ${colors.primary}; font-weight: 500; font-size: 13px;">${exp.position || ''}</p>
                            ${exp.description ? `<p style="margin-top: 4px; color: #777; font-size: 13px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(exp.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.projects.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h3 style="color: ${colors.primary}; font-size: 15px; margin-bottom: 12px; font-weight: 500; letter-spacing: 1px;">项目实践</h3>
                    ${resumeData.projects.map(project => `
                        <div style="margin-bottom: 12px; padding-left: 12px; border-left: 3px solid ${colors.primary}40;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong style="color: #333;">${project.projectName || '项目名称'}</strong>
                                <span style="color: #888; font-size: 12px;">${project.startDate || ''} ${project.endDate ? `- ${project.endDate}` : ''}</span>
                            </div>
                            <p style="margin-top: 4px; color: ${colors.primary}; font-weight: 500; font-size: 13px;">${project.role || ''}</p>
                            ${project.description ? `<p style="margin-top: 4px; color: #777; font-size: 13px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(project.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.honors.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h3 style="color: ${colors.primary}; font-size: 15px; margin-bottom: 12px; font-weight: 500; letter-spacing: 1px;">荣誉证书</h3>
                    ${resumeData.honors.map(honor => `
                        <div style="margin-bottom: 12px; padding-left: 12px; border-left: 3px solid ${colors.primary}40;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong style="color: #333;">${honor.name || '荣誉名称'}</strong>
                                <span style="color: #888; font-size: 12px;">${honor.date || honor.startDate || ''}</span>
                            </div>
                            ${honor.issuer ? `<p style="margin-top: 4px; color: #666; font-size: 13px;">${honor.issuer}</p>` : ''}
                            ${honor.description ? `<p style="margin-top: 4px; color: #777; font-size: 13px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(honor.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.skills.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <h3 style="color: ${colors.primary}; font-size: 15px; margin-bottom: 12px; font-weight: 500; letter-spacing: 1px;">技能</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                        ${resumeData.skills.map(skill => `
                            <span style="border: 1px solid ${colors.primary}30; color: ${colors.primary}; padding: 6px 16px; border-radius: 25px; font-size: 13px;">${skill.name} ${skill.level ? `<span style="opacity: 0.7;">· ${skill.level}</span>` : ''}</span>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
            
            ${resumeData.evaluation ? `
                <div style="margin-bottom: 22px;">
                    <h3 style="color: ${colors.primary}; font-size: 15px; margin-bottom: 12px; font-weight: 500; letter-spacing: 1px;">自我评价</h3>
                    <p style="white-space: pre-wrap; line-height: 1.6; color: #555; font-size: 13px;">${formatTextWithBreaks(resumeData.evaluation)}</p>
                </div>
            ` : ''}
        </div>
    `;
}

function renderVerticalClassicTemplate() {
    const colors = colorSchemes[resumeData.colorScheme];
    const photoUrl = resumeData.photo;
    return `
        <div class="resume-content" style="padding: 30px; font-size: 14px; line-height: 1.6;">
            <div style="background: ${colors.primary}; color: white; padding: 25px; text-align: center; margin-bottom: 25px;">
                ${photoUrl ? `
                    <div style="margin-bottom: 18px; display: flex; justify-content: center;">
                        ${renderPhoto(photoUrl, 'white', '4px', 'none')}
                    </div>
                ` : ''}
                <h1 style="font-size: 28px; margin-bottom: 8px; font-weight: 700;">${resumeData.personal.name || '姓名'}</h1>
                ${resumeData.personal.jobObjective ? `<p style="font-size: 16px; opacity: 0.9; margin-bottom: 15px;">${resumeData.personal.jobObjective}</p>` : ''}
                <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; font-size: 13px;">
                    ${resumeData.personal.phone ? `<span><strong>手机号：</strong>${resumeData.personal.phone}</span>` : ''}
                    ${resumeData.personal.email ? `<span><strong>邮箱：</strong>${resumeData.personal.email}</span>` : ''}
                </div>
                ${resumeData.personal.address ? `<div style="margin-top: 8px; font-size: 13px;"><strong>地址：</strong>${resumeData.personal.address}</div>` : ''}
            </div>
            
            ${resumeData.education.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <div style="background: #f5f5f5; padding: 8px 15px; margin-bottom: 12px; border-left: 4px solid ${colors.primary};">
                        <h3 style="color: ${colors.primary}; font-size: 16px; margin: 0; font-weight: 600;">教育背景</h3>
                    </div>
                    ${resumeData.education.map(edu => `
                        <div style="margin-bottom: 14px; padding: 10px 15px; border: 1px solid #eee; border-radius: 4px;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: #333; font-size: 14px;">${edu.school || '学校'}</strong>
                                <span style="color: #666; font-size: 12px;">${edu.startDate || ''} ${edu.endDate ? `- ${edu.endDate}` : ''}</span>
                            </div>
                            <p style="margin: 6px 0 3px 0; color: ${colors.primary}; font-weight: 500;">${edu.major || ''} ${edu.degree || ''}</p>
                            ${edu.description ? `<p style="color: #666; font-size: 13px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(edu.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.experience.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <div style="background: #f5f5f5; padding: 8px 15px; margin-bottom: 12px; border-left: 4px solid ${colors.primary};">
                        <h3 style="color: ${colors.primary}; font-size: 16px; margin: 0; font-weight: 600;">工作经历</h3>
                    </div>
                    ${resumeData.experience.map(exp => `
                        <div style="margin-bottom: 14px; padding: 10px 15px; border: 1px solid #eee; border-radius: 4px;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: #333; font-size: 14px;">${exp.company || '公司'}</strong>
                                <span style="color: #666; font-size: 12px;">${exp.startDate || ''} ${exp.endDate ? `- ${exp.endDate}` : ''}</span>
                            </div>
                            <p style="margin: 6px 0 3px 0; color: ${colors.primary}; font-weight: 500;">${exp.position || ''}</p>
                            ${exp.description ? `<p style="color: #666; font-size: 13px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(exp.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.projects.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <div style="background: #f5f5f5; padding: 8px 15px; margin-bottom: 12px; border-left: 4px solid ${colors.primary};">
                        <h3 style="color: ${colors.primary}; font-size: 16px; margin: 0; font-weight: 600;">项目实践</h3>
                    </div>
                    ${resumeData.projects.map(project => `
                        <div style="margin-bottom: 14px; padding: 10px 15px; border: 1px solid #eee; border-radius: 4px;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: #333; font-size: 14px;">${project.projectName || '项目名称'}</strong>
                                <span style="color: #666; font-size: 12px;">${project.startDate || ''} ${project.endDate ? `- ${project.endDate}` : ''}</span>
                            </div>
                            <p style="margin: 6px 0 3px 0; color: ${colors.primary}; font-weight: 500;">${project.role || ''}</p>
                            ${project.description ? `<p style="color: #666; font-size: 13px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(project.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.honors.length > 0 ? `
                <div style="margin-bottom: 22px;">
                    <div style="background: #f5f5f5; padding: 8px 15px; margin-bottom: 12px; border-left: 4px solid ${colors.primary};">
                        <h3 style="color: ${colors.primary}; font-size: 16px; margin: 0; font-weight: 600;">荣誉证书</h3>
                    </div>
                    ${resumeData.honors.map(honor => `
                        <div style="margin-bottom: 14px; padding: 10px 15px; border: 1px solid #eee; border-radius: 4px;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: #333; font-size: 14px;">${honor.name || '荣誉名称'}</strong>
                                <span style="color: #666; font-size: 12px;">${honor.date || honor.startDate || ''}</span>
                            </div>
                            ${honor.issuer ? `<p style="margin: 6px 0 3px 0; color: #555;">${honor.issuer}</p>` : ''}
                            ${honor.description ? `<p style="color: #666; font-size: 13px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(honor.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                ${resumeData.skills.length > 0 ? `
                    <div>
                        <div style="background: #f5f5f5; padding: 8px 15px; margin-bottom: 12px; border-left: 4px solid ${colors.primary};">
                            <h3 style="color: ${colors.primary}; font-size: 16px; margin: 0; font-weight: 600;">技能证书</h3>
                        </div>
                        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                            ${resumeData.skills.map(skill => `
                                <span style="background: ${colors.primary}10; color: ${colors.primary}; padding: 5px 14px; border-radius: 18px; font-size: 13px; border: 1px solid ${colors.primary}30;">${skill.name} ${skill.level ? `<span style="opacity: 0.7;">· ${skill.level}</span>` : ''}</span>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
                
                ${resumeData.evaluation ? `
                    <div>
                        <div style="background: #f5f5f5; padding: 8px 15px; margin-bottom: 12px; border-left: 4px solid ${colors.primary};">
                            <h3 style="color: ${colors.primary}; font-size: 16px; margin: 0; font-weight: 600;">自我评价</h3>
                        </div>
                        <div style="padding: 10px 15px; background: #fafafa; border-radius: 4px;">
                            <p style="color: #555; white-space: pre-wrap; line-height: 1.6; font-size: 13px; margin: 0;">${formatTextWithBreaks(resumeData.evaluation)}</p>
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

function renderSimpleVerticalTemplate() {
    const colors = colorSchemes[resumeData.colorScheme];
    const photoUrl = resumeData.photo;
    return `
        <div class="resume-content" style="padding: 35px; font-size: 14px; line-height: 1.6;">
            <div style="text-align: center; padding-bottom: 25px; border-bottom: 2px solid ${colors.primary}; margin-bottom: 25px;">
                ${photoUrl ? `
                    <div style="margin-bottom: 18px; display: flex; justify-content: center;">
                        ${renderPhoto(photoUrl, colors.primary, '4px', 'none')}
                    </div>
                ` : ''}
                <h1 style="font-size: 30px; color: ${colors.primary}; margin-bottom: 8px; font-weight: 700;">${resumeData.personal.name || '姓名'}</h1>
                ${resumeData.personal.jobObjective ? `<p style="font-size: 16px; color: #444; margin-bottom: 15px; font-weight: 500;">${resumeData.personal.jobObjective}</p>` : ''}
                <div style="display: flex; justify-content: center; gap: 18px; flex-wrap: wrap; color: #666; font-size: 13px;">
                    ${resumeData.personal.gender ? `<span><strong>性别：</strong>${resumeData.personal.gender}</span>` : ''}
                    ${resumeData.personal.birthYear ? `<span><strong>出生年份：</strong>${resumeData.personal.birthYear}</span>` : ''}
                    ${resumeData.personal.phone ? `<span><strong>手机号：</strong>${resumeData.personal.phone}</span>` : ''}
                    ${resumeData.personal.email ? `<span><strong>邮箱：</strong>${resumeData.personal.email}</span>` : ''}
                </div>
                ${resumeData.personal.address ? `<p style="margin-top: 10px; color: #666; font-size: 13px;"><strong>地址：</strong>${resumeData.personal.address}</p>` : ''}
            </div>
            
            ${resumeData.education.length > 0 ? `
                <div style="margin-bottom: 24px;">
                    <h2 style="color: ${colors.primary}; font-size: 17px; font-weight: 600; border-bottom: 1px solid ${colors.primary}40; padding-bottom: 6px; margin-bottom: 14px;">教育背景</h2>
                    ${resumeData.education.map(edu => `
                        <div style="margin-bottom: 14px;">
                            <div style="display: flex; justify-content: space-between; align-items: baseline;">
                                <strong style="color: #333; font-size: 15px;">${edu.school || '学校'}</strong>
                                <span style="color: #777; font-size: 12px;">${edu.startDate || ''} ${edu.endDate ? `- ${edu.endDate}` : ''}</span>
                            </div>
                            <p style="color: ${colors.primary}; margin: 5px 0; font-weight: 500; font-size: 14px;">${edu.major || ''} ${edu.degree || ''}</p>
                            ${edu.description ? `<p style="color: #666; font-size: 13px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(edu.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.experience.length > 0 ? `
                <div style="margin-bottom: 24px;">
                    <h2 style="color: ${colors.primary}; font-size: 17px; font-weight: 600; border-bottom: 1px solid ${colors.primary}40; padding-bottom: 6px; margin-bottom: 14px;">工作经历</h2>
                    ${resumeData.experience.map(exp => `
                        <div style="margin-bottom: 14px;">
                            <div style="display: flex; justify-content: space-between; align-items: baseline;">
                                <strong style="color: #333; font-size: 15px;">${exp.company || '公司'}</strong>                                <span style="color: #777; font-size: 12px;">${exp.startDate || ''} ${exp.endDate ? `- ${exp.endDate}` : ''}</span>
                            </div>
                            <p style="color: ${colors.primary}; margin: 5px 0; font-weight: 500; font-size: 14px;">${exp.position || ''}</p>
                            ${exp.description ? `<p style="color: #666; font-size: 13px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(exp.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${resumeData.projects.length > 0 ? `
                <div style="margin-bottom: 24px;">
                    <h2 style="color: ${colors.primary}; font-size: 17px; font-weight: 600; border-bottom: 1px solid ${colors.primary}40; padding-bottom: 6px; margin-bottom: 14px;">项目实践</h2>
                    ${resumeData.projects.map(project => `
                        <div style="margin-bottom: 14px;">
                            <div style="display: flex; justify-content: space-between; align-items: baseline;">
                                <strong style="color: #333; font-size: 15px;">${project.projectName || '项目名称'}</strong>
                                <span style="color: #777; font-size: 12px;">${project.startDate || ''} ${project.endDate ? `- ${project.endDate}` : ''}</span>
                            </div>
                            <p style="color: ${colors.primary}; margin: 5px 0; font-weight: 500; font-size: 14px;">${project.role || ''}</p>
                            ${project.description ? `<p style="color: #666; font-size: 13px; white-space: pre-wrap; line-height: 1.5;">${formatTextWithBreaks(project.description)}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 25px;">
                <div>
                    ${resumeData.honors.length > 0 ? `
                        <div style="margin-bottom: 20px;">
                            <h2 style="color: ${colors.primary}; font-size: 17px; font-weight: 600; margin-bottom: 14px;">荣誉证书</h2>
                            ${resumeData.honors.map(honor => `
                                <div style="margin-bottom: 12px;">
                                    <div style="display: flex; justify-content: space-between;">
                                        <strong style="color: #333; font-size: 14px;">${honor.name || '荣誉名称'}</strong>
                                        <span style="color: #777; font-size: 12px;">${honor.date || honor.startDate || ''}</span>
                                    </div>
                                    ${honor.issuer ? `<p style="color: #666; margin: 4px 0; font-size: 13px;">${honor.issuer}</p>` : ''}
                                    ${honor.description ? `<p style="color: #777; font-size: 12px; white-space: pre-wrap;">${formatTextWithBreaks(honor.description)}</p>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    ${resumeData.skills.length > 0 ? `
                        <div>
                            <h2 style="color: ${colors.primary}; font-size: 17px; font-weight: 600; margin-bottom: 14px;">技能证书</h2>
                            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                                ${resumeData.skills.map(skill => `
                                    <span style="background: ${colors.primary}; color: white; padding: 6px 16px; border-radius: 20px; font-size: 13px;">${skill.name}</span>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
                
                ${resumeData.evaluation ? `
                    <div>
                        <h2 style="color: ${colors.primary}; font-size: 17px; font-weight: 600; margin-bottom: 14px;">自我评价</h2>
                        <div style="background: ${colors.primary}08; padding: 15px; border-radius: 6px;">
                            <p style="color: #555; white-space: pre-wrap; line-height: 1.7; font-size: 14px; margin: 0;">${formatTextWithBreaks(resumeData.evaluation)}</p>
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

function renderBusinessVerticalTemplate() {
    const colors = colorSchemes[resumeData.colorScheme];
    const photoUrl = resumeData.photo;
    return `
        <div class="resume-content" style="padding: 0; font-size: 14px; line-height: 1.6;">
            <div style="background: linear-gradient(135deg, ${colors.primary}, ${colors.secondary}); color: white; padding: 35px 30px; text-align: center;">
                ${photoUrl ? `
                    <div style="margin-bottom: 20px; display: flex; justify-content: center;">
                        ${renderPhoto(photoUrl, 'white', '6px', '0 4px 15px rgba(0,0,0,0.2)')}
                    </div>
                ` : ''}
                <h1 style="font-size: 32px; margin-bottom: 8px; font-weight: 700; text-shadow: 0 2px 4px rgba(0,0,0,0.1);">${resumeData.personal.name || '姓名'}</h1>
                ${resumeData.personal.jobObjective ? `<p style="font-size: 17px; opacity: 0.95; margin-bottom: 18px; font-weight: 500;">${resumeData.personal.jobObjective}</p>` : ''}
                <div style="display: flex; justify-content: center; gap: 25px; flex-wrap: wrap; font-size: 14px;">
                    ${resumeData.personal.phone ? `<span><strong>手机号：</strong>${resumeData.personal.phone}</span>` : ''}
                    ${resumeData.personal.email ? `<span><strong>邮箱：</strong>${resumeData.personal.email}</span>` : ''}
                    ${resumeData.personal.address ? `<span><strong>地址：</strong>${resumeData.personal.address}</span>` : ''}
                </div>
            </div>
            
            <div style="padding: 30px;">
                ${resumeData.education.length > 0 ? `
                    <div style="margin-bottom: 28px;">
                        <div style="display: flex; align-items: center; margin-bottom: 16px;">
                            <div style="width: 5px; height: 24px; background: ${colors.primary}; margin-right: 12px;"></div>
                            <h2 style="font-size: 18px; color: ${colors.primary}; margin: 0; font-weight: 600;">教育背景</h2>
                        </div>
                        ${resumeData.education.map(edu => `
                            <div style="margin-bottom: 16px; padding: 14px; background: #fafafa; border-radius: 6px; border-left: 3px solid ${colors.primary};">
                                <div style="display: flex; justify-content: space-between; align-items: baseline;">
                                    <strong style="color: #222; font-size: 15px;">${edu.school || '学校'}</strong>
                                    <span style="color: #777; font-size: 13px;">${edu.startDate || ''} ${edu.endDate ? `- ${edu.endDate}` : ''}</span>
                                </div>
                                <p style="color: ${colors.primary}; margin: 8px 0; font-weight: 600; font-size: 14px;">${edu.major || ''} ${edu.degree || ''}</p>
                                ${edu.description ? `<p style="color: #555; font-size: 13px; white-space: pre-wrap; line-height: 1.6;">${formatTextWithBreaks(edu.description)}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${resumeData.experience.length > 0 ? `
                    <div style="margin-bottom: 28px;">
                        <div style="display: flex; align-items: center; margin-bottom: 16px;">
                            <div style="width: 5px; height: 24px; background: ${colors.primary}; margin-right: 12px;"></div>
                            <h2 style="font-size: 18px; color: ${colors.primary}; margin: 0; font-weight: 600;">工作经历</h2>
                        </div>
                        ${resumeData.experience.map(exp => `
                            <div style="margin-bottom: 16px; padding: 14px; background: #fafafa; border-radius: 6px; border-left: 3px solid ${colors.primary};">
                                <div style="display: flex; justify-content: space-between; align-items: baseline;">
                                    <strong style="color: #222; font-size: 15px;">${exp.company || '公司'}</strong>
                                    <span style="color: #777; font-size: 13px;">${exp.startDate || ''} ${exp.endDate ? `- ${exp.endDate}` : ''}</span>
                                </div>
                                <p style="color: ${colors.primary}; margin: 8px 0; font-weight: 600; font-size: 14px;">${exp.position || ''}</p>
                                ${exp.description ? `<p style="color: #555; font-size: 13px; white-space: pre-wrap; line-height: 1.6;">${formatTextWithBreaks(exp.description)}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                
                ` : ''}
                
                ${resumeData.projects.length > 0 ? `
                    <div style="margin-bottom: 28px;">
                        <div style="display: flex; align-items: center; margin-bottom: 16px;">
                            <div style="width: 5px; height: 24px; background: ${colors.primary}; margin-right: 12px;"></div>
                            <h2 style="font-size: 18px; color: ${colors.primary}; margin: 0; font-weight: 600;">项目实践</h2>
                        </div>
                        ${resumeData.projects.map(project => `
                            <div style="margin-bottom: 16px; padding: 14px; background: #fafafa; border-radius: 6px; border-left: 3px solid ${colors.primary};">
                                <div style="display: flex; justify-content: space-between; align-items: baseline;">
                                    <strong style="color: #222; font-size: 15px;">${project.projectName || '项目名称'}</strong>
                                    <span style="color: #777; font-size: 13px;">${project.startDate || ''} ${project.endDate ? `- ${project.endDate}` : ''}</span>
                                </div>
                                <p style="color: ${colors.primary}; margin: 8px 0; font-weight: 600; font-size: 14px;">${project.role || ''}</p>
                                ${project.description ? `<p style="color: #555; font-size: 13px; white-space: pre-wrap; line-height: 1.6;">${formatTextWithBreaks(project.description)}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 25px;">
                    ${resumeData.honors.length > 0 ? `
                        <div>
                            <div style="display: flex; align-items: center; margin-bottom: 16px;">
                                <div style="width: 5px; height: 24px; background: ${colors.primary}; margin-right: 12px;"></div>
                                <h2 style="font-size: 18px; color: ${colors.primary}; margin: 0; font-weight: 600;">荣誉证书</h2>
                            </div>
                            ${resumeData.honors.map(honor => `
                                <div style="margin-bottom: 12px; padding: 12px; background: #fafafa; border-radius: 6px;">
                                    <div style="display: flex; justify-content: space-between; align-items: baseline;">
                                        <strong style="color: #222; font-size: 14px;">${honor.name || '荣誉名称'}</strong>
                                        <span style="color: #777; font-size: 12px;">${honor.date || honor.startDate || ''}</span>
                                    </div>
                                    ${honor.issuer ? `<p style="color: #666; margin: 6px 0; font-size: 13px;">${honor.issuer}</p>` : ''}
                                    ${honor.description ? `<p style="color: #777; font-size: 12px; white-space: pre-wrap;">${formatTextWithBreaks(honor.description)}</p>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    <div>
                        ${resumeData.skills.length > 0 ? `
                            <div style="margin-bottom: 25px;">
                                <div style="display: flex; align-items: center; margin-bottom: 16px;">
                                    <div style="width: 5px; height: 24px; background: ${colors.primary}; margin-right: 12px;"></div>
                                    <h2 style="font-size: 18px; color: ${colors.primary}; margin: 0; font-weight: 600;">技能证书</h2>
                                </div>
                                <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                                    ${resumeData.skills.map(skill => `
                                        <span style="background: linear-gradient(135deg, ${colors.primary}, ${colors.secondary}); color: white; padding: 8px 18px; border-radius: 22px; font-size: 14px; font-weight: 500; box-shadow: 0 2px 8px ${colors.primary}30;">${skill.name}</span>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                        
                        ${resumeData.evaluation ? `
                            <div>
                                <div style="display: flex; align-items: center; margin-bottom: 16px;">
                                    <div style="width: 5px; height: 24px; background: ${colors.primary}; margin-right: 12px;"></div>
                                    <h2 style="font-size: 18px; color: ${colors.primary}; margin: 0; font-weight: 600;">自我评价</h2>
                                </div>
                                <div style="background: linear-gradient(135deg, ${colors.primary}08, ${colors.secondary}08); padding: 18px; border-radius: 8px; border: 1px solid ${colors.primary}15;">
                                    <p style="color: #444; white-space: pre-wrap; line-height: 1.7; font-size: 14px; margin: 0;">${formatTextWithBreaks(resumeData.evaluation)}</p>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
}
// ============ 多页PDF导出与页数检测功能 ============

// PDF 页面配置
const PDF_CONFIG = {
    A4_WIDTH_MM: 210,
    A4_HEIGHT_MM: 297,
    PADDING_MM: 10, // 边距
    MIN_FONT_SCALE: 0.7, // 最小字体缩放
    DPI: 96 // 屏幕DPI
};

// 全局变量
let currentPageCount = 1;
let lastAnalysisResult = null;

/**
 * 计算内容在PDF中的页数
 */
async function calculatePDFPageCount() {
    const preview = document.getElementById('resumePreview');
    if (!preview) return 1;
    
    // 保存原始状态
    const originalStyles = {
        overflow: preview.style.overflow,
        height: preview.style.height,
        minHeight: preview.style.minHeight,
        maxHeight: preview.style.maxHeight
    };
    
    // 临时移除高度限制以测量完整内容
    preview.style.overflow = 'visible';
    preview.style.height = 'auto';
    preview.style.minHeight = 'auto';
    preview.style.maxHeight = 'none';
    
    try {
        // 等待DOM稳定
        await new Promise(r => setTimeout(r, 50));
        
        // 使用html2canvas获取内容尺寸
        const canvas = await html2canvas(preview, {
            scale: 0.5, // 降低scale加速计算
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            windowWidth: preview.scrollWidth,
            windowHeight: preview.scrollHeight,
            scrollX: 0,
            scrollY: 0
        });
        
        // 计算比例
        const contentWidthPx = canvas.width;
        const contentHeightPx = canvas.height;
        
        // 转换：A4宽度(210mm)对应的像素高度
        const pxPerMm = contentWidthPx / PDF_CONFIG.A4_WIDTH_MM;
        const singlePageHeightPx = PDF_CONFIG.A4_HEIGHT_MM * pxPerMm;
        
        // 计算页数（考虑边距）
        const usableHeightPx = singlePageHeightPx - (PDF_CONFIG.PADDING_MM * 2 * pxPerMm);
        const pageCount = Math.ceil(contentHeightPx / usableHeightPx);
        
        return Math.max(1, pageCount);
        
    } catch (error) {
        console.error('页数计算失败:', error);
        return 1; // 出错时默认1页
    } finally {
        // 恢复原始状态
        preview.style.overflow = originalStyles.overflow;
        preview.style.height = originalStyles.height;
        preview.style.minHeight = originalStyles.minHeight;
        preview.style.maxHeight = originalStyles.maxHeight;
    }
}

/**
 * 更新页数提示UI
 */
async function updatePageCountHint() {
    const hintElement = document.getElementById('pageCountHint');
    const textElement = document.getElementById('pageCountText');
    const singlePageBtn = document.getElementById('exportSinglePageBtn');
    const multiPageBtn = document.getElementById('exportMultiPageBtn');
    
    if (!hintElement || !textElement) return;
    
    showToast('正在计算页数...', 'info');
    
    currentPageCount = await calculatePDFPageCount();
    
    // 根据页数显示不同的提示样式
    if (currentPageCount === 1) {
        hintElement.style.display = 'block';
        hintElement.style.background = '#ecfdf5';
        hintElement.style.border = '1px solid #a7f3d0';
        hintElement.style.color = '#065f46';
        textElement.textContent = '✅ 当前内容导出后将生成 1 页PDF';
        
        if (singlePageBtn) singlePageBtn.style.display = 'inline-block';
        if (multiPageBtn) multiPageBtn.style.display = 'none';
    } else {
        hintElement.style.display = 'block';
        hintElement.style.background = '#fff8e6';
        hintElement.style.border = '1px solid #fed7aa';
        hintElement.style.color = '#92400e';
        textElement.textContent = `📄 当前内容导出后将生成 ${currentPageCount} 页PDF`;
        
        if (singlePageBtn) singlePageBtn.style.display = 'inline-block';
        if (multiPageBtn) multiPageBtn.style.display = 'inline-block';
    }
    
    showToast(`页数计算完成：${currentPageCount}页`, 'success');
}

/**
 * 多页PDF导出功能
 */
async function exportMultiPagePDF() {
    const preview = document.getElementById('resumePreview');
    if (!preview) return;
    
    showToast('正在生成多页PDF...', 'info');
    
    // 保存原始状态
    const originalStyles = {
        overflow: preview.style.overflow,
        height: preview.style.height,
        minHeight: preview.style.minHeight,
        maxHeight: preview.style.maxHeight
    };
    
    // 临时移除高度限制
    preview.style.overflow = 'visible';
    preview.style.height = 'auto';
    preview.style.minHeight = 'auto';
    preview.style.maxHeight = 'none';
    
    try {
        // 等待DOM稳定
        await new Promise(r => setTimeout(r, 100));
        
        // 1. 获取完整内容的Canvas
        const fullCanvas = await html2canvas(preview, {
            scale: 2.5, // 高清晰度
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            windowWidth: preview.scrollWidth,
            windowHeight: preview.scrollHeight,
            scrollX: 0,
            scrollY: 0,
            logging: false
        });
        
        // 2. 计算分页参数
        const imgData = fullCanvas.toDataURL('image/png');
        const imgWidthPx = fullCanvas.width;
        const imgHeightPx = fullCanvas.height;
        
        // 转换为PDF尺寸
        const contentWidthMm = PDF_CONFIG.A4_WIDTH_MM - (PDF_CONFIG.PADDING_MM * 2);
        const contentHeightMm = PDF_CONFIG.A4_HEIGHT_MM - (PDF_CONFIG.PADDING_MM * 2);
        
        // 计算缩放比例（保持宽高比）
        const scaleRatio = contentWidthMm / (imgWidthPx / (PDF_CONFIG.DPI * 0.03937)); // 转换px到mm
        
        // 计算每页的高度（像素）
        const pageHeightPx = contentHeightMm / scaleRatio;
        const pageCount = Math.ceil(imgHeightPx / pageHeightPx);
        
        // 3. 创建PDF
        const pdf = new jspdf.jsPDF('p', 'mm', 'a4');
        
        // 4. 逐页添加内容
        for (let page = 0; page < pageCount; page++) {
            if (page > 0) {
                pdf.addPage();
            }
            
            const yOffset = page * pageHeightPx;
            
            // 创建临时canvas来裁剪当前页
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = imgWidthPx;
            tempCanvas.height = Math.min(pageHeightPx, imgHeightPx - yOffset);
            
            const tempCtx = tempCanvas.getContext('2d');
            tempCtx.drawImage(fullCanvas, 0, yOffset, imgWidthPx, tempCanvas.height, 0, 0, imgWidthPx, tempCanvas.height);
            
            // 添加到PDF
            const pageImgData = tempCanvas.toDataURL('image/png');
            pdf.addImage(
                pageImgData, 
                'PNG', 
                PDF_CONFIG.PADDING_MM, 
                PDF_CONFIG.PADDING_MM, 
                contentWidthMm, 
                tempCanvas.height * scaleRatio
            );
            
            showToast(`正在生成第 ${page + 1}/${pageCount} 页...`, 'info');
        }
        
        // 5. 保存PDF
        pdf.save(`${resumeData.personal.name || 'OM简历'}_${pageCount}页.pdf`);
        
        showToast(`多页PDF导出成功！共 ${pageCount} 页`, 'success');
        
    } catch (error) {
        console.error('多页PDF导出失败:', error);
        showToast('多页PDF导出失败，请重试', 'error');
        
        // 失败时尝试单页导出作为备选
        if (confirm('多页导出失败，是否尝试单页导出？')) {
            originalExportToPDF();
        }
    } finally {
        // 恢复原始状态
        preview.style.overflow = originalStyles.overflow;
        preview.style.height = originalStyles.height;
        preview.style.minHeight = originalStyles.minHeight;
        preview.style.maxHeight = originalStyles.maxHeight;
    }
}

/**
 * 重写showExportPreview函数，添加页数计算
 */
const originalShowExportPreview = showExportPreview;
showExportPreview = async function() {
    // 调用原始函数显示预览
    originalShowExportPreview.apply(this, arguments);
    
    // 延迟计算页数，等待预览渲染完成
    setTimeout(async () => {
        await updatePageCountHint();
    }, 300);
};

/**
 * 重写exportToPDF函数，支持单页/多页选择
 */
const originalExportToPDF = exportToPDF;
exportToPDF = function(forceSinglePage = null) {
    if (forceSinglePage === true) {
        // 强制单页导出
        showToast('正在进行单页导出...', 'info');
        originalExportToPDF.call(this);
    } else if (forceSinglePage === false || currentPageCount > 1) {
        // 多页导出
        exportMultiPagePDF();
    } else {
        // 默认根据页数决定
        if (currentPageCount > 1) {
            exportMultiPagePDF();
        } else {
            originalExportToPDF.call(this);
        }
    }
};

/**
 * 添加实时页数提示（在编辑时显示）
 */
function initRealtimePageHint() {
    // 在预览区域添加小提示
    const previewArea = document.querySelector('.preview-area');
    if (!previewArea) return;
    
    // 创建小提示元素
    const hintDiv = document.createElement('div');
    hintDiv.id = 'realtimePageHint';
    hintDiv.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        background: rgba(255, 255, 255, 0.95);
        padding: 8px 12px;
        border-radius: 20px;
        font-size: 12px;
        color: #666;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        z-index: 100;
        cursor: pointer;
        transition: all 0.3s ease;
    `;
    hintDiv.title = '点击刷新页数估算';
    hintDiv.innerHTML = '📄 页数计算中...';
    previewArea.appendChild(hintDiv);
    
    // 点击刷新
    hintDiv.addEventListener('click', async () => {
        hintDiv.innerHTML = '📄 计算中...';
        const count = await calculatePDFPageCount();
        hintDiv.innerHTML = count === 1 ? '📄 1页' : `📄 ${count}页`;
    });
    
    // 防抖更新
    let updateTimeout;
    const debouncedUpdate = () => {
        clearTimeout(updateTimeout);
        updateTimeout = setTimeout(async () => {
            const count = await calculatePDFPageCount();
            hintDiv.innerHTML = count === 1 ? '📄 1页' : `📄 ${count}页`;
            hintDiv.style.background = count > 1 ? 'rgba(255, 248, 230, 0.95)' : 'rgba(236, 253, 245, 0.95)';
        }, 1000);
    };
    
    // 监听数据变化
    document.querySelectorAll('input, textarea').forEach(el => {
        el.addEventListener('input', debouncedUpdate);
    });
    
    // 初始计算
    setTimeout(async () => {
        const count = await calculatePDFPageCount();
        hintDiv.innerHTML = count === 1 ? '📄 1页' : `📄 ${count}页`;
    }, 500);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initRealtimePageHint, 1000);
});