import {cert, initializeApp} from "firebase-admin/app"
import serviceAccount from "../serviceAccountKey.json" with {type:"json"}

export const app=initializeApp({
  credential: cert(serviceAccount)
});
//We use initializeApp() to initialize the Firebase Admin SDK. 
//During initialization, Firebase uses the serviceAccountKey.json (through cert()) to verify that our backend is an authorized server for this Firebase project.

