require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Item = require('./models/Item');

const sampleItems = [
  {
    itemName: 'Sony WH-1000XM4 Headphones',
    description:
      'Matte black wireless noise-cancelling headphones inside a dark grey hard-shell zip case. Small white sticker inside the lid.',
    reportType: 'Lost',
    category: 'Electronics',
    location: 'Central Library, 2nd Floor Reading Hall',
    reportDate: new Date('2026-12-26T10:30:00Z'),
    studentName: 'Aditi Tiwari',
    rollNumber: '2500320100076',
    contactEmail: 'aditi.tiwari@campus.edu',
    status: 'Open',
  },
  {
    itemName: 'University Student ID Card',
    description:
      'Laminated B.Tech CSE student identity card attached to a navy blue campus lanyard. Found on the bench outside the auditorium.',
    reportType: 'Found',
    category: 'ID Card',
    location: 'Main Auditorium Courtyard',
    reportDate: new Date('2026-12-27T08:15:00Z'),
    studentName: 'Rohan Mehta',
    rollNumber: '2500320100112',
    contactEmail: 'rohan.mehta@campus.edu',
    status: 'Open',
  },
  {
    itemName: 'Operating System Concepts Textbook',
    description:
      'Hardcover 10th edition Silberschatz textbook with blue highlighter markings in chapters 3 and 4 and sticky tabs.',
    reportType: 'Lost',
    category: 'Books',
    location: 'Academic Block C, Room 304',
    reportDate: new Date('2026-12-24T14:20:00Z'),
    studentName: 'Priya Nair',
    rollNumber: '2500320100048',
    contactEmail: 'priya.nair@campus.edu',
    status: 'Claimed',
  },
  {
    itemName: 'Olive Green Canvas Backpack',
    description:
      'Water-resistant laptop backpack containing a spiral notebook, steel bottle, and a pair of reading glasses.',
    reportType: 'Found',
    category: 'Bags',
    location: 'Campus Cafeteria, East Wing',
    reportDate: new Date('2026-12-22T12:45:00Z'),
    studentName: 'Karan Verma',
    rollNumber: '2500320100089',
    contactEmail: 'karan.verma@campus.edu',
    status: 'Returned',
  },
  {
    itemName: 'Casio Scientific Calculator fx-991EX',
    description:
      'Black and white ClassWiz calculator with a slide-on protective cover. Initials written faintly on the battery door.',
    reportType: 'Found',
    category: 'Electronics',
    location: 'Examination Hall B, Row 5',
    reportDate: new Date('2026-12-25T16:00:00Z'),
    studentName: 'Sneha Gupta',
    rollNumber: '2500320100063',
    contactEmail: 'sneha.gupta@campus.edu',
    status: 'Returned',
  },
  {
    itemName: 'Silver Analog Wristwatch',
    description:
      'Minimalist stainless steel wristwatch with a white dial and brown leather strap left near the badminton court seating.',
    reportType: 'Lost',
    category: 'Accessories',
    location: 'Indoor Sports Complex, Court 2',
    reportDate: new Date('2026-12-28T06:40:00Z'),
    studentName: 'Aarav Sharma',
    rollNumber: '2500320100021',
    contactEmail: 'aarav.sharma@campus.edu',
    status: 'Open',
  },
  {
    itemName: 'Hostel Brass Keychain Set',
    description:
      'Three brass keys on a circular metal ring with a small wooden compass fob. Found beside the north gate cycle stand.',
    reportType: 'Found',
    category: 'Other',
    location: 'North Gate Bicycle Stand',
    reportDate: new Date('2026-12-23T09:10:00Z'),
    studentName: 'Neha Kulkarni',
    rollNumber: '2500320100095',
    contactEmail: 'neha.kulkarni@campus.edu',
    status: 'Claimed',
  },
  {
    itemName: 'Black Insulated Water Flask',
    description:
      '750ml matte black stainless steel flask with a carabiner cap. Left on the back desk after the morning lab session.',
    reportType: 'Lost',
    category: 'Other',
    location: 'CSE Programming Lab 2',
    reportDate: new Date('2026-12-27T11:50:00Z'),
    studentName: 'Vikram Joshi',
    rollNumber: '2500320100104',
    contactEmail: 'vikram.joshi@campus.edu',
    status: 'Open',
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();
    const shouldReset = process.argv.includes('--reset');

    if (shouldReset) {
      await Item.deleteMany({});
      console.log('Cleared existing item reports.');
    } else {
      const existingCount = await Item.countDocuments();
      if (existingCount > 0) {
        console.log(
          `Database already contains ${existingCount} item report(s). Run with --reset to replace sample data.`
        );
        await mongoose.disconnect();
        return;
      }
    }

    const inserted = await Item.insertMany(sampleItems);
    console.log(`Seeded ${inserted.length} sample item reports into CampusLostFoundDB.items`);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedDatabase();
