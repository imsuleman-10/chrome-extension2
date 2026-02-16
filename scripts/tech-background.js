document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('tech-canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const technologies = [
    { name: 'Python', color: '#3776AB', symbol: 'Python' },
    { name: 'HTML', color: '#E34F26', symbol: 'HTML' },
    { name: 'CSS', color: '#1572B6', symbol: 'CSS' },
    { name: 'JavaScript', color: '#aa9d3dff', symbol: 'JS', textColor: '#000' },
    { name: 'C++', color: '#00599C', symbol: 'C++' },
    { name: 'Java', color: '#007396', symbol: 'Java' },
    { name: 'MongoDB', color: '#47A248', symbol: 'MongoDB' },
    { name: 'MySQL', color: '#336791', symbol: 'MySQL' },
    { name: 'Express.js', color: '#000000', symbol: 'Express' },
    { name: 'Node.js', color: '#339933', symbol: 'Node' },
    { name: 'React', color: '#61DAFB', symbol: 'React', textColor: '#ffffffff' },
    { name: 'Django', color: '#092E20', symbol: 'Django' },
    { name: 'Flask', color: '#E34F26', symbol: 'Flask' },
    { name: 'Next.js', color: '#000000', symbol: 'Next.js' },
    { name: 'Kotlin', color: '#7F52FF', symbol: 'Kotlin' },
    { name: 'PHP', color: '#777BB4', symbol: 'PHP' },
    { name: 'C#', color: '#239120', symbol: 'C#' },
    { name: 'Pandas', color: '#150458', symbol: 'Pandas' },
    { name: 'Tailwind', color: '#06B6D4', symbol: 'Tailwind' },
    { name: 'Laravel', color: '#FF2D20', symbol: 'Laravel' },
    { name: 'jQuery', color: '#0769AD', symbol: 'jQuery' },
    { name: 'Bootstrap', color: '#7952B3', symbol: 'Bootstrap' },
    { name: 'Angular', color: '#DD0031', symbol: 'Angular' },
    { name: 'NumPy', color: '#013243', symbol: 'NumPy' },
    { name: 'PyTorch', color: '#EE4C2C', symbol: 'PyTorch' },
    { name: 'SciPy', color: '#8CAAE6', symbol: 'SciPy' },
    // Added more languages, frameworks, and libraries
    { name: 'Ruby', color: '#CC0000', symbol: 'Ruby' },
    { name: 'Vue.js', color: '#4FC08D', symbol: 'Vue' },
    { name: 'Go', color: '#00ADD8', symbol: 'Go' },
    { name: 'Rust', color: '#DEA584', symbol: 'Rust' },
    { name: '.NET', color: '#512BD4', symbol: '.NET' },
    { name: 'Flutter', color: '#02569B', symbol: 'Flutter' },
    { name: 'Swift', color: '#F05138', symbol: 'Swift' },
    { name: 'Matplotlib', color: '#11557C', symbol: 'Matplot' },
    { name: 'Seaborn', color: '#3776AB', symbol: 'Seaborn' },
    { name: 'Sass', color: '#CC6699', symbol: 'Sass' },
    { name: 'GraphQL', color: '#E10098', symbol: 'GraphQL' },
    { name: 'Webpack', color: '#8DD6F9', symbol: 'Webpack' },
    { name: 'Docker', color: '#2496ED', symbol: 'Docker' },
    { name: 'AWS', color: '#FF9900', symbol: 'AWS' },
    { name: 'Git', color: '#F05032', symbol: 'Git' },
    { name: 'SQLite', color: '#003B57', symbol: 'SQLite' }
  ];
  
  const items = [];
  const itemCount = Math.floor((canvas.width * canvas.height) / 10000);
  
  // Create floating items
  for (let i = 0; i < itemCount; i++) {
    const tech = technologies[Math.floor(Math.random() * technologies.length)];
    items.push({
      tech: tech,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 12 + Math.random() * 16,
      speed: 0.3 + Math.random() * 0.7,
      angle: Math.random() * Math.PI * 2
    });
  }
  
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    items.forEach(item => {
      // Draw background circle
      ctx.beginPath();
      ctx.arc(item.x, item.y, item.size * 1.2, 0, Math.PI * 2);
      ctx.fillStyle = item.tech.color + '40'; // 40 = 25% opacity
      ctx.fill();
      
      // Draw text
      ctx.font = `bold ${item.size}px 'Courier New', monospace`;
      ctx.fillStyle = item.tech.textColor || '#fff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.tech.symbol, item.x, item.y);
      
      // Move item
      item.x += Math.cos(item.angle) * item.speed;
      item.y += Math.sin(item.angle) * item.speed * 1.5;
      
      // Bounce off edges
      if (item.x < item.size || item.x > canvas.width - item.size) {
        item.angle = Math.PI - item.angle;
      }
      if (item.y < item.size || item.y > canvas.height - item.size) {
        item.angle = -item.angle;
      }
    });
    
    requestAnimationFrame(draw);
  }
  
  draw();
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
});