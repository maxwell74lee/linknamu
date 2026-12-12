import { getClient } from "./mongodb";

type ClickDoc = { _id: string; count: number };

async function collection() {
  const client = await getClient();
  if (!client) return null;
  return client.db(process.env.MONGODB_DB ?? "linknamu").collection<ClickDoc>("clicks");
}

export async function getClickCounts(): Promise<Record<string, number>> {
  try {
    const col = await collection();
    if (!col) return {};
    const docs = await col.find().toArray();
    return Object.fromEntries(docs.map((d) => [d._id, d.count]));
  } catch (e) {
    console.error("클릭 수 조회 실패", e);
    return {};
  }
}

export async function incrementClick(id: string): Promise<void> {
  try {
    const col = await collection();
    if (!col) return;
    await col.updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
  } catch (e) {
    console.error("클릭 수 기록 실패", e);
  }
}
