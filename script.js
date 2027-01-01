// ================= MATRIX RAIN =================
const canvas = document.getElementById('matrix');
if (canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const letters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*";
  const fontSize = 16;
  const columns = Math.floor(canvas.width / fontSize);
  const drops = Array(columns).fill(1);

  function drawMatrix() {
    ctx.fillStyle = "rgba(5, 5, 5, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff1744";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
      const text = letters.charAt(Math.floor(Math.random() * letters.length));
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }
  setInterval(drawMatrix, 50);

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ================= SMOOTH SCROLL =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ================= ROADMAP DATA & MODAL =================
const roadmapData = {
  1: {
    title: "01 // Computer Fundamentals",
    desc: "Computer kaise kaam karta hai—ye har hacker ki pehli seekh hai.",
    topics: [
      "Hardware: CPU, RAM, Storage, Motherboard",
      "Software: OS, Applications, Drivers",
      "File System: FAT32, NTFS, ext4",
      "Virtualization basics (VirtualBox)",
      "Basic troubleshooting"
    ],
    tools: "VirtualBox, Windows/Linux File Explorer",
    practice: "Apne system ke hardware aur OS ko explore karo—Task Manager, Disk Management, Device Manager."
  },
  2: {
    title: "02 // Networking Basics",
    desc: "Network kaise kaam karta hai—bina iske hacking adhoori hai.",
    topics: [
      "OSI Model & TCP/IP Model",
      "IP Address, Subnetting, MAC Address",
      "DNS, DHCP, NAT, Routing",
      "Common Ports: 21, 22, 80, 443, 3389",
      "HTTP/HTTPS request-response cycle"
    ],
    tools: "Wireshark, Ping, Traceroute, Nslookup",
    practice: "Apne ghar ke Wi-Fi par Wireshark se traffic dekho—sirf apne network par."
  },
  3: {
    title: "03 // Operating Systems",
    desc: "Hacker ka main hathiyar Linux hai—aur Windows CLI bhi zaroori.",
    topics: [
      "Linux file system & permissions",
      "Terminal commands: ls, cd, chmod, grep, find",
      "Kali Linux basics",
      "Windows CMD & PowerShell basics",
      "User & group management"
    ],
    tools: "Kali Linux (VirtualBox), Windows CMD, PowerShell",
    practice: "VirtualBox mein Kali install karo aur daily 10 commands practice karo."
  },
  4: {
    title: "04 // Programming",
    desc: "Automation aur scripting ke liye Python sabse best hai.",
    topics: [
      "Python basics: variables, loops, functions",
      "File handling & requests module",
      "Automation scripts",
      "Bash scripting basics",
      "Git & GitHub basics"
    ],
    tools: "Python, VS Code, Git",
    practice: "Chhote scripts banao—password generator, port scanner (authorized target par)."
  },
  5: {
    title: "05 // Web Technologies",
    desc: "Website kaise kaam karti hai—ye samajhna web hacking ke liye zaroori hai.",
    topics: [
      "HTML, CSS, JavaScript basics",
      "HTTP methods: GET, POST, PUT, DELETE",
      "Cookies, Sessions, APIs",
      "Databases: SQL basics",
      "Browser DevTools"
    ],
    tools: "Browser DevTools, Postman, SQLite",
    practice: "Browser DevTools se Network tab kholo aur website requests dekho."
  },
  6: {
    title: "06 // Cybersecurity Core",
    desc: "Security ke fundamental concepts—jo har hacker ko pata hone chahiye.",
    topics: [
      "CIA Triad: Confidentiality, Integrity, Availability",
      "OWASP Top 10 vulnerabilities",
      "Authentication vs Authorization",
      "Encryption, Hashing, Salting",
      "Malware types & antivirus basics"
    ],
    tools: "OWASP Juice Shop, DVWA",
    practice: "DVWA apne laptop par install karo aur lab mein OWASP Top 10 practice karo."
  },
  7: {
    title: "07 // Hands-on Practice",
    desc: "Theory se kaam nahi chalega—legal labs mein practice zaroori hai.",
    topics: [
      "TryHackMe: Beginner rooms",
      "Hack The Box: Easy machines",
      "PortSwigger Web Security Academy",
      "PicoCTF challenges",
      "CTF competitions"
    ],
    tools: "TryHackMe, Hack The Box, PortSwigger, PicoCTF",
    practice: "Roz 1 room/challenge solve karo—consistency hi growth hai."
  },
  8: {
    title: "08 // Build & Grow",
    desc: "Seekhne ke baad ab apna portfolio aur career banao.",
    topics: [
      "Penetration Testing Report writing",
      "Bug Bounty platforms: HackerOne, Bugcrowd",
      "Vulnerability assessment basics",
      "Cloud security basics (AWS/Azure)",
      "Certifications: eJPT, OSCP (baad mein)"
    ],
    tools: "HackerOne, Bugcrowd, GitHub, Notion",
    practice: "Bug bounty programs join karo—pehle chhote targets se shuru karo."
  }
};

function openRoadmap(id) {
  const data = roadmapData[id];
  if (!data) return;

  document.getElementById('modalTitle').innerText = data.title;
  document.getElementById('modalBody').innerHTML = `
    <p>${data.desc}</p>
    <h3>📚 Topics to Learn:</h3>
    <ul>${data.topics.map(t => `<li>${t}</li>`).join('')}</ul>
    <h3>🛠️ Tools:</h3>
    <p>${data.tools}</p>
    <h3>🎯 Practice:</h3>
    <p>${data.practice}</p>
    <p style="margin-top:15px; color:#ff9800; font-size:0.8rem;">
      ⚠️ Sirf apne system ya authorized labs par practice karo.
    </p>
  `;

  document.getElementById('roadmapModal').classList.add('active');
}

function closeRoadmap() {
  document.getElementById('roadmapModal').classList.remove('active');
}

// Close modal when clicking outside content
document.addEventListener('click', function(e) {
  const modal = document.getElementById('roadmapModal');
  if (e.target === modal) {
    closeRoadmap();
  }
});
