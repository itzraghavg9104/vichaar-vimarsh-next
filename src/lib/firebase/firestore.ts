import {
    collection,
    doc,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    increment,
    serverTimestamp,
    CollectionReference,
    DocumentData,
} from 'firebase/firestore';
import { db } from './config';
import type { Post, Comment } from '@/types';

// Helper to get collection reference with null check
function getCollection(name: string): CollectionReference<DocumentData> {
    if (!db) {
        throw new Error('Firestore is not configured. Please set Firebase environment variables.');
    }
    return collection(db, name);
}

// Posts CRUD
export async function getPosts(category?: string, language?: string): Promise<Post[]> {
    const postsCollection = getCollection('posts');
    let q = query(postsCollection, orderBy('createdAt', 'desc'));

    if (category && category !== 'all') {
        q = query(postsCollection, where('category', '==', category), orderBy('createdAt', 'desc'));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        updatedAt: doc.data().updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    })) as Post[];
}

export async function getPostById(id: string): Promise<Post | null> {
    const postsCollection = getCollection('posts');
    const docRef = doc(postsCollection, id);
    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) {
        return null;
    }

    const data = snapshot.data();
    return {
        id: snapshot.id,
        ...data,
        createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    } as Post;
}

export async function getFeaturedPosts(count: number = 6): Promise<Post[]> {
    const postsCollection = getCollection('posts');
    const q = query(postsCollection, orderBy('views', 'desc'), limit(count));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        updatedAt: doc.data().updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    })) as Post[];
}

export async function createPost(postData: Omit<Post, 'id' | 'createdAt' | 'updatedAt' | 'views' | 'likes' | 'reactions'>) {
    const postsCollection = getCollection('posts');
    const newPost = {
        ...postData,
        views: 0,
        likes: 0,
        reactions: { heart: 0, clap: 0, sad: 0, smile: 0 },
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    };

    const docRef = await addDoc(postsCollection, newPost);
    return { id: docRef.id, ...newPost };
}

export async function updatePost(id: string, updates: Partial<Post>) {
    const postsCollection = getCollection('posts');
    const docRef = doc(postsCollection, id);
    await updateDoc(docRef, {
        ...updates,
        updatedAt: serverTimestamp(),
    });
}

export async function deletePost(id: string) {
    const postsCollection = getCollection('posts');
    const docRef = doc(postsCollection, id);
    await deleteDoc(docRef);
}

export async function incrementViews(id: string) {
    const postsCollection = getCollection('posts');
    const docRef = doc(postsCollection, id);
    await updateDoc(docRef, {
        views: increment(1),
    });
}

// Comments
export async function getComments(postId: string): Promise<Comment[]> {
    const commentsCollection = getCollection('comments');
    const q = query(
        commentsCollection,
        where('postId', '==', postId),
        orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        updatedAt: doc.data().updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    })) as Comment[];
}

export async function addComment(commentData: Omit<Comment, 'id' | 'createdAt' | 'updatedAt'>) {
    const commentsCollection = getCollection('comments');
    const newComment = {
        ...commentData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    };

    const docRef = await addDoc(commentsCollection, newComment);
    return { id: docRef.id, ...newComment };
}

export async function deleteComment(id: string) {
    const commentsCollection = getCollection('comments');
    const docRef = doc(commentsCollection, id);
    await deleteDoc(docRef);
}

// Favorites
export async function getUserFavorites(userId: string): Promise<string[]> {
    const favoritesCollection = getCollection('favorites');
    const q = query(favoritesCollection, where('userId', '==', userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data().postId as string);
}

export async function toggleFavorite(userId: string, postId: string): Promise<boolean> {
    const favoritesCollection = getCollection('favorites');
    const q = query(
        favoritesCollection,
        where('userId', '==', userId),
        where('postId', '==', postId)
    );
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
        await addDoc(favoritesCollection, { userId, postId, createdAt: serverTimestamp() });
        return true;
    } else {
        await deleteDoc(snapshot.docs[0].ref);
        return false;
    }
}

// Reactions
export async function toggleReaction(userId: string, postId: string, reactionType: keyof Post['reactions']): Promise<boolean> {
    const reactionsCollection = getCollection('reactions');
    const postsCollection = getCollection('posts');
    const q = query(
        reactionsCollection,
        where('userId', '==', userId),
        where('postId', '==', postId),
        where('type', '==', reactionType)
    );
    const snapshot = await getDocs(q);
    const postRef = doc(postsCollection, postId);

    if (snapshot.empty) {
        await addDoc(reactionsCollection, { userId, postId, type: reactionType, createdAt: serverTimestamp() });
        await updateDoc(postRef, { [`reactions.${reactionType}`]: increment(1) });
        return true;
    } else {
        await deleteDoc(snapshot.docs[0].ref);
        await updateDoc(postRef, { [`reactions.${reactionType}`]: increment(-1) });
        return false;
    }
}

export async function getUserReactions(userId: string, postId: string): Promise<Array<keyof Post['reactions']>> {
    const reactionsCollection = getCollection('reactions');
    const q = query(
        reactionsCollection,
        where('userId', '==', userId),
        where('postId', '==', postId)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data().type as keyof Post['reactions']);
}
