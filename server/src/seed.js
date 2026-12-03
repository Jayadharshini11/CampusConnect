import bcrypt from 'bcrypt';
import { connectDB, disconnectDB } from './config/db.js';
import College from './models/College.model.js';
import User from './models/User.model.js';
import Post from './models/Post.model.js';
import Project from './models/Project.model.js';
import Team from './models/Team.model.js';
import Event from './models/Event.model.js';

const DEMO_PASSWORD = 'Password123!';

async function seed() {
  await connectDB();

  let college = await College.findOne({ code: 'ANNAU' });
  if (!college) {
    college = await College.create({
      name: 'Anna University, Guindy, Chennai',
      code: 'ANNAU',
      domain: 'annau.edu',
      location: 'Chennai, Tamil Nadu',
    });
  }

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);

  const demoUsersData = [
    {
      name: 'Aarav Mehta',
      email: 'aarav@annau.edu',
      role: 'student',
      department: 'Computer Science & Engineering',
      graduationYear: 2027,
      bio: 'Full-stack developer building React & Node.js campus tools.',
      skills: ['React.js', 'Node.js', 'MongoDB'],
      interests: ['Web Dev', 'Hackathons'],
    },
    {
      name: 'Priya Nair',
      email: 'priya@annau.edu',
      role: 'student',
      department: 'Artificial Intelligence & Data Science',
      graduationYear: 2026,
      bio: 'AI/ML enthusiast exploring LLMs and computer vision.',
      skills: ['Python', 'Artificial Intelligence', 'PyTorch'],
      interests: ['AI Research', 'Open Source'],
    },
    {
      name: 'Rohan Kulkarni',
      email: 'rohan@annau.edu',
      role: 'student',
      department: 'Information Technology',
      graduationYear: 2028,
      bio: 'UI/UX designer & frontend engineer focused on clean interfaces.',
      skills: ['UI/UX', 'Figma', 'React.js'],
      interests: ['Design Systems', 'Product Design'],
    },
    {
      name: 'Campus Admin',
      email: 'admin@annau.edu',
      role: 'college_admin',
      department: 'Administration',
      graduationYear: 2025,
      bio: 'Official CampusConnect administrator for Anna University.',
      skills: ['Community Management'],
      interests: ['Student Innovation'],
    },
  ];

  const users = [];
  for (const u of demoUsersData) {
    let existing = await User.findOne({ email: u.email });
    if (!existing) {
      existing = await User.create({
        ...u,
        passwordHash,
        collegeId: college._id,
        isActive: true,
      });
    }
    users.push(existing);
  }

  const [aarav, priya, rohan] = users;

  if ((await Post.countDocuments({ collegeId: college._id })) === 0) {
    await Post.create([
      {
        collegeId: college._id,
        authorId: aarav._id,
        title: 'Looking for teammates for Smart India Hackathon!',
        content:
          'We are building an AI-powered campus navigation & study assistant. Looking for 1 UI/UX designer and 1 Python developer.',
        category: 'general',
        tags: ['Hackathon', 'React', 'AI'],
      },
      {
        collegeId: college._id,
        authorId: priya._id,
        title: 'Intro to Machine Learning Workshop Notes',
        content:
          'Shared our weekend ML study group slides and starter notebooks. Drop a comment if you want to join next Saturday!',
        category: 'general',
        tags: ['Python', 'ML', 'StudyGroup'],
      },
    ]);
  }

  if ((await Project.countDocuments({ collegeId: college._id })) === 0) {
    await Project.create([
      {
        collegeId: college._id,
        ownerId: aarav._id,
        title: 'AI Study Buddy',
        description:
          'Collaborative exam prep assistant that summarizes lecture notes and generates practice quizzes for engineering students.',
        requiredSkills: ['React.js', 'Node.js', 'Python'],
        members: [{ userId: aarav._id }, { userId: priya._id }],
        status: 'open',
      },
      {
        collegeId: college._id,
        ownerId: rohan._id,
        title: 'Campus Event Hub',
        description:
          'Centralized calendar and RSVP tracker for all department symposiums, hackathons, and club meetups.',
        requiredSkills: ['UI/UX', 'React.js', 'MongoDB'],
        members: [{ userId: rohan._id }],
        status: 'open',
      },
    ]);
  }

  if ((await Team.countDocuments({ collegeId: college._id })) === 0) {
    await Team.create([
      {
        collegeId: college._id,
        leaderId: aarav._id,
        name: 'Team Innovate Chennai',
        description: 'Cross-department product & hackathon team building campus utilities.',
        members: [{ userId: aarav._id }, { userId: priya._id }, { userId: rohan._id }],
      },
    ]);
  }

  if ((await Event.countDocuments({ collegeId: college._id })) === 0) {
    const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const twoWeeks = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
    await Event.create([
      {
        collegeId: college._id,
        organizerId: aarav._id,
        title: 'Chennai Campus Hackathon 2026',
        description: '24-hour student hackathon focused on EdTech, FinTech, and Campus Sustainability.',
        location: 'CEG Main Auditorium, Anna University',
        startsAt: nextWeek,
        endsAt: new Date(nextWeek.getTime() + 4 * 60 * 60 * 1000),
        attendees: [aarav._id, priya._id],
      },
      {
        collegeId: college._id,
        organizerId: priya._id,
        title: 'GenAI & Full-Stack Bootcamp',
        description: 'Hands-on session building MERN + AI applications from scratch.',
        location: 'CSE Seminar Hall, Block B',
        startsAt: twoWeeks,
        endsAt: new Date(twoWeeks.getTime() + 3 * 60 * 60 * 1000),
        attendees: [priya._id, rohan._id],
      },
    ]);
  }

  console.log('Demo seed completed! Login with aarav@annau.edu / Password123!');
  await disconnectDB();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
