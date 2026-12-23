
const mongoose = require('mongoose');
const dns = require('dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);
require('dotenv').config();

const Portfolio = require('./models/Portfolio');

const projects = [
  {
    title: 'E-Commerce Website',
    client: 'Style Store',
    category: 'Web Design',
    image: 'https://i.pinimg.com/736x/6f/fa/0e/6ffa0e022050753fe55bb91260adbb5f.jpg',
    description: 'A modern e-commerce website designed to provide a smooth online shopping experience.',
    technology: 'React, CSS, JavaScript'
  },
  {
    title: 'Travel Mobile App',
    client: 'Travel Agency',
    category: 'App Development',
    image: 'https://i.pinimg.com/736x/a0/07/90/a00790f623c5e80a2ba3d7a69646bb6a.jpg',
    description: 'A travel application designed to help users explore and plan their trips.',
    technology: 'React Native, JavaScript'
  },
  {
    title: 'Brand Identity',
    client: 'Creative Brand',
    category: 'Branding',
    image: 'https://i.pinimg.com/736x/8b/ad/7f/8bad7f11917cef74ca5e202c981d0617.jpg',
    description: 'A creative brand identity project with a consistent visual style.',
    technology: 'Adobe Illustrator, Photoshop'
  },
  {
    title: 'Restaurant Website',
    client: 'Food Restaurant',
    category: 'Web Design',
    image: 'https://i.pinimg.com/1200x/e6/7b/77/e67b7749b51dfd4b08dec1704820bc34.jpg',
    description: 'A restaurant website showcasing its menu and services.',
    technology: 'React, CSS, JavaScript'
  },
  {
    title: 'Fitness Application',
    client: 'Fitness Studio',
    category: 'App Development',
    image: 'https://i.pinimg.com/736x/86/23/86/862386ca6902ff918f5ff8c252613031.jpg',
    description: 'A fitness application to support workout and fitness activities.',
    technology: 'React Native, JavaScript'
  },
  {
    title: 'Marketing Campaign',
    client: 'Marketing Agency',
    category: 'Marketing',
    image: 'https://i.pinimg.com/1200x/18/de/dd/18dedd1a4b6a786747c37a7f60708e5e.jpg',
    description: 'A digital marketing campaign focused on brand awareness.',
    technology: 'Digital Marketing'
  }
];

async function addPortfolioData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const project of projects) {
      const existing = await Portfolio.findOne({
        title: project.title
      });

      if (!existing) {
        await Portfolio.create(project);
        console.log('Added:', project.title);
      } else {
        console.log('Already exists:', project.title);
      }
    }

    console.log('Portfolio data migration completed!');
  } catch (error) {
    console.log('Migration Error:', error);
  } finally {
    await mongoose.disconnect();
  }
}

addPortfolioData();
