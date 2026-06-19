// public/site-helper.js

const SiteHelper = {
  // 配置数据
  config: {
    siteUrl: 'https://ssl-ysb.com',
    keywords: ['易胜博体育', '体育赛事', '竞猜分析', '实时比分'],
    badgeColors: ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6']
  },

  // 页面提示卡片
  showTipCard: function(message, type = 'info') {
    const existing = document.querySelector('.site-helper-tip-card');
    if (existing) existing.remove();

    const card = document.createElement('div');
    card.className = 'site-helper-tip-card';
    card.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 16px 20px;
      border-radius: 8px;
      color: #fff;
      font-size: 14px;
      line-height: 1.5;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 9999;
      max-width: 320px;
      background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#c0392b' : '#2980b9'};
    `;
    card.innerHTML = `<span>${this.escapeHtml(message)}</span>`;

    document.body.appendChild(card);

    setTimeout(() => {
      card.style.transition = 'opacity 0.5s';
      card.style.opacity = '0';
      setTimeout(() => card.remove(), 500);
    }, 4000);
  },

  // 关键词徽章生成
  generateBadges: function(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    const keywords = this.config.keywords;

    keywords.forEach((kw, index) => {
      const badge = document.createElement('span');
      const color = this.config.badgeColors[index % this.config.badgeColors.length];
      badge.className = 'site-helper-badge';
      badge.style.cssText = `
        display: inline-block;
        margin: 4px 6px;
        padding: 6px 14px;
        background: ${color};
        color: #fff;
        border-radius: 20px;
        font-size: 13px;
        font-weight: 500;
        cursor: default;
        transition: transform 0.2s;
      `;
      badge.textContent = this.escapeHtml(kw);

      badge.addEventListener('mouseenter', () => {
        badge.style.transform = 'scale(1.08)';
      });
      badge.addEventListener('mouseleave', () => {
        badge.style.transform = 'scale(1)';
      });

      container.appendChild(badge);
    });
  },

  // 访问说明
  showAccessGuide: function() {
    const guide = document.createElement('div');
    guide.className = 'site-helper-guide';
    guide.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 20px;
      background: #2c3e50;
      color: #ecf0f1;
      padding: 14px 18px;
      border-radius: 10px;
      font-size: 13px;
      line-height: 1.6;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
      max-width: 260px;
      z-index: 9998;
    `;

    const url = this.config.siteUrl;
    guide.innerHTML = `
      <strong>访问提示</strong><br>
      欢迎来到 <a href="${this.escapeHtml(url)}" target="_blank" style="color:#f1c40f;text-decoration:underline;">${this.escapeHtml(url)}</a><br>
      您可以浏览体育资讯、查看实时数据。<br>
      本站聚焦 <strong>${this.escapeHtml(this.config.keywords[0])}</strong> 相关信息。<br>
      点击右上角关闭此提示。
    `;

    guide.addEventListener('click', function(e) {
      if (e.target.tagName !== 'A') {
        guide.style.transition = 'opacity 0.4s';
        guide.style.opacity = '0';
        setTimeout(() => guide.remove(), 400);
      }
    });

    document.body.appendChild(guide);
  },

  // 工具：HTML 转义
  escapeHtml: function(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return String(text).replace(/[&<>"']/g, function(m) {
      return map[m];
    });
  },

  // 初始化
  init: function() {
    // 页面加载后执行
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.showAccessGuide();
        this.showTipCard('页面加载完成，欢迎访问', 'success');
      });
    } else {
      this.showAccessGuide();
      this.showTipCard('页面加载完成，欢迎访问', 'success');
    }

    // 若页面存在 badge 容器则自动生成
    const badgeContainer = document.getElementById('keyword-badges');
    if (badgeContainer) {
      this.generateBadges('keyword-badges');
    }
  }
};

// 自动初始化
SiteHelper.init();