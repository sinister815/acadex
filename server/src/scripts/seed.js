import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../models/User.model.js';
import { Note } from '../models/Note.model.js';

dotenv.config();

const seed = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI required');

  await mongoose.connect(uri);
  console.log('Connected for seeding...');

  await Note.deleteMany({});
  await User.deleteMany({});

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@smartnotes.edu',
    password: 'Admin@12345',
    role: 'admin',
    branch: 'CSE',
    semester: 6,
  });

  const student = await User.create({
    name: 'Demo Student',
    email: 'student@smartnotes.edu',
    password: 'Student@12345',
    role: 'student',
    branch: 'CSE',
    semester: 5,
  });

  const sampleNotes = [
    {
      title: 'Data Structures — Complete Notes',
      description: 'Arrays, linked lists, trees, graphs with examples.',
      subject: 'DSA',
      semester: 3,
      branch: 'CSE',
      type: 'notes',
      tags: ['dsa', 'trees', 'graphs'],
      author: student._id,
      status: 'approved',
      upvoteCount: 12,
      downloadCount: 45,
    },
    {
      title: 'DBMS End Sem PYQ 2024',
      description: 'Previous year questions with solutions.',
      subject: 'DBMS',
      semester: 5,
      branch: 'CSE',
      type: 'pyq',
      tags: ['pyq', 'dbms', 'sql'],
      author: student._id,
      status: 'approved',
      upvoteCount: 28,
      downloadCount: 90,
    },
    {
      title: 'Operating Systems Cheatsheet',
      description: 'Processes, scheduling, memory, deadlocks quick revision.',
      subject: 'OS',
      semester: 4,
      branch: 'CSE',
      type: 'cheatsheet',
      tags: ['os', 'revision'],
      author: admin._id,
      status: 'approved',
      upvoteCount: 18,
      downloadCount: 60,
    },
    {
      title: 'Computer Networks Unit 1-3',
      description: 'Pending moderation sample upload.',
      subject: 'CN',
      semester: 5,
      branch: 'ECE',
      type: 'notes',
      tags: ['networks'],
      author: student._id,
      status: 'pending',
    },
  ];

  await Note.insertMany(sampleNotes);

  console.log('\nSeed complete!\n');
  console.log('Admin:  admin@smartnotes.edu  /  Admin@12345');
  console.log('Student: student@smartnotes.edu  /  Student@12345');
  console.log(`Notes created: ${sampleNotes.length}\n`);

  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
