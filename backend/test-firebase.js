import { admin, db } from './config/firebase.js';

async function testFirebase() {
  try {
    // Test Realtime Database
    const ref = db.ref('test');
    await ref.set({
      message: 'Firebase is working!',
      timestamp: Date.now()
    });
    
    const snapshot = await ref.once('value');
    console.log('✅ Firebase Connected!');
    console.log('📊 Data:', snapshot.val());
    
    // Cleanup
    await ref.remove();
    
  } catch (error) {
    console.error('❌ Firebase Error:', error);
  }
}

testFirebase();