"use client";

export default function TestScrollPage() {
  return (
    <div style={{ 
      width: '100%', 
      minHeight: '200vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem'
    }}>
      <h1 style={{ 
        color: 'white', 
        fontSize: '3rem', 
        textAlign: 'center',
        marginBottom: '2rem'
      }}>
        滚动测试页面
      </h1>
      
      <div style={{
        background: 'rgba(255,255,255,0.1)',
        padding: '2rem',
        borderRadius: '1rem',
        marginBottom: '2rem',
        color: 'white'
      }}>
        <h2>第一段内容</h2>
        <p>这是页面的开始部分。请尝试向下滚动。</p>
      </div>
      
      <div style={{
        background: 'rgba(255,255,255,0.1)',
        padding: '2rem',
        borderRadius: '1rem',
        marginBottom: '2rem',
        color: 'white'
      }}>
        <h2>第二段内容</h2>
        <p>如果你能看到这里，说明滚动功能正常。</p>
      </div>
      
      <div style={{
        background: 'rgba(255,255,255,0.1)',
        padding: '2rem',
        borderRadius: '1rem',
        marginBottom: '2rem',
        color: 'white'
      }}>
        <h2>第三段内容</h2>
        <p>继续向下滚动查看更多内容。</p>
      </div>
      
      <div style={{
        background: 'rgba(255,255,255,0.1)',
        padding: '2rem',
        borderRadius: '1rem',
        marginBottom: '2rem',
        color: 'white'
      }}>
        <h2>第四段内容</h2>
        <p>这是页面的底部部分。</p>
      </div>
      
      <div style={{
        background: 'rgba(255,255,255,0.1)',
        padding: '2rem',
        borderRadius: '1rem',
        marginBottom: '2rem',
        color: 'white'
      }}>
        <h2>第五段内容</h2>
        <p>如果你能看到这里，说明滚动功能完全正常！</p>
      </div>
    </div>
  );
} 