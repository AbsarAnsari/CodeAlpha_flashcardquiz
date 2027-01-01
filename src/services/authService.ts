import { onAuthStateChanged, signInAnonymously, type User } from '@react-native-firebase/auth';

import { auth } from '@/firebase/config';

export function subscribeToAuth(
  onUser: (user: User) => void,
  onError: (error: Error) => void,
): () => void {
  let signInStarted = false;

  return onAuthStateChanged(
    auth,
    (user) => {
      if (user) {
        onUser(user);
        return;
      }

      if (!signInStarted) {
        signInStarted = true;
        signInAnonymously(auth).catch(onError);
      }
    },
    onError,
  );
}
