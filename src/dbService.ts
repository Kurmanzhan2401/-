import { db, auth } from "./firebase";
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";
import { Booking, Review } from "./types";
import { INITIAL_REVIEWS } from "./data";

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function saveBooking(booking: Booking): Promise<string> {
  const path = "bookings";
  try {
    const docRef = await addDoc(collection(db, path), {
      ...booking,
      createdAt: new Date().toISOString(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchMyBookings(bookingIds: string[]): Promise<Booking[]> {
  if (!bookingIds || bookingIds.length === 0) return [];
  const path = "bookings";
  try {
    const q = query(collection(db, path), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    const bookings: Booking[] = [];
    querySnapshot.forEach((doc) => {
      if (bookingIds.includes(doc.id)) {
        bookings.push({ id: doc.id, ...doc.data() } as Booking);
      }
    });
    return bookings;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveReview(review: Review): Promise<void> {
  const path = "reviews";
  try {
    await addDoc(collection(db, path), {
      ...review,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchReviews(): Promise<Review[]> {
  const path = "reviews";
  try {
    const q = query(collection(db, path), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    const dbReviews: Review[] = [];
    querySnapshot.forEach((doc) => {
      dbReviews.push({ id: doc.id, ...doc.data() } as Review);
    });
    // Merge database reviews with initial reviews, putting DB reviews first
    return [...dbReviews, ...INITIAL_REVIEWS];
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}
