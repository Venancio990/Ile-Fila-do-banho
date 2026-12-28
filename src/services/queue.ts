import {
	collection,
	doc,
	getDoc,
	getDocs,
	limit,
	onSnapshot,
	orderBy,
	query,
	serverTimestamp,
	setDoc,
	deleteDoc,
	updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import type { Member, QueueEntry, QueueStatus } from "../types";

async function getNextOrder(ileId: string): Promise<number> {
	const q = query(
		collection(db, "iles", ileId, "queue"),
		orderBy("order", "desc"),
		limit(1),
	);
	const snap = await getDocs(q);

	if (snap.empty) {
		return 1;
	}

	return snap.docs[0].data().order + 1;
}

export async function joinQueue(member: Member): Promise<boolean> {
	const ref = doc(db, "iles", member.ileId, "queue", member.id);
	const snap = await getDoc(ref);

	if (snap.exists()) {
		return false;
	}

	const order = await getNextOrder(member.ileId);

	await setDoc(ref, {
		memberId: member.id,
		memberName: member.name,
		status: "waiting",
		order: order,
		joinedAt: serverTimestamp(),
	});
	return true;
}

export async function leaveQueue(member: Member): Promise<void> {
	const ref = doc(db, "iles", member.ileId, "queue", member.id);

	await deleteDoc(ref);
}

export async function updateStatus(
	member: Member,
	status: QueueStatus,
): Promise<void> {
	const ref = doc(db, "iles", member.ileId, "queue", member.id);

	await updateDoc(ref, {
		status: status,
	});
}

// Deixa a proxima pessoa passar na sua frente
export async function passTurn(
	member: Member,
	entries: QueueEntry[],
): Promise<void> {
	const next = entries[1];
	const afterNext = entries[2];

	if (!next) {
		return;
	}

	const newOrder = afterNext ? (next.order + afterNext.order) / 2 : next.order + 1;

	const ref = doc(db,"iles",member.ileId, "queue", member.id);
	await updateDoc(ref, {order: newOrder, status:"waiting"});
}

export function listenQueue(
	ileId: string,
	onChange: (entries: QueueEntry[]) => void,
): () => void {
	const q = query(collection(db, "iles", ileId, "queue"), orderBy("order"));

	return onSnapshot(
		q,
		(snap) => {
			const entries = snap.docs.map((d) => ({
				id: d.id,
				memberId: d.data().memberId,
				memberName: d.data().memberName,
				status: d.data().status,
				order: d.data().order,
				joinedAt: d.data().joinedAt,
			}));

			onChange(entries);
		},
		(error) => console.log("Erro ao escutar a fila: ", error),
	);
}
