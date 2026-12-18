// Edit your content here. Empty lists hide their section and nav link.
export const profile = {
  name: 'Jacob𓃠 | MrWrongMoves', title: 'IT Student | Aspiring Web Developer | Network Engineering & Architecture Enthusiast',
  tagline: 'Building today. Connecting tomorrow.', github: 'https://github.com/MrWrongMoves', photo: '/me.png',
  intro: 'I am a fourth-year Bachelor of Science in Information Technology student interested in web development, networking, and network engineering and architecture. I enjoy exploring technology, developing practical solutions, and continuously improving my technical skills through hands-on learning and academic projects.',
  about: 'I study Information Technology at Northern Bukidnon State College. I like making things for the web and understanding how networks carry them. I learn best by building, testing and fixing real problems, and I am always curious about new tools.'
}
export const skills = {
  'Programming languages': ['HTML','CSS','JavaScript','Java'],
  'Database and backend': ['MySQL','Firebase','Supabase','XAMPP'],
  'Development tools': ['Visual Studio Code','Git','GitHub','Figma'],
  'Networking': ['Cisco Packet Tracer','Computer Networking','Network Troubleshooting'],
  'Other': ['Technical Troubleshooting','UI/UX Design','Problem-Solving']
}
// Entry shape: { title, org, date, text, image }
export const organizations = []
export const awards = []
export const education = [{ title: 'BS in Information Technology', org: 'Northern Bukidnon State College', date: 'Fourth year' }]
export const experience = [{ title: 'BANHA capstone project', org: 'Academic project experience', text: 'An IoT-based classroom environment monitoring study.' }]
export const projects = [{
  title: 'BANHA', category: ['IoT','Academic Projects'], tags: ['IoT','Sensors','Dashboard'],
  short: 'An academic capstone that monitors classroom temperature and noise and examines their relationship with academic performance.',
  image: '', repo: '', demo: '',
  details: {
    'Full title': 'BANHA: A Quasi-Experimental Study of Classroom Environmental Conditions and Their Correlation with Students\' Academic Performance Using an IoT-Based Approach',
    'Overview': 'An IoT-based classroom environmental monitoring project. It is academic work, not a commercial product.',
    'Problem': 'Understanding how classroom temperature and noise relate to students\' academic performance.',
    'Objectives': 'Monitor temperature and noise, and examine their relationship with academic performance.',
    'Main functions': 'Collect sensor readings, transmit the data and show it on a monitoring dashboard.',
    'Architecture': 'Sensors → data transmission → monitoring dashboard',
    'Technologies used': '', 'Hardware': '', 'Software': '', 'My contribution': '', 'Development progress': ''
  }
}]
