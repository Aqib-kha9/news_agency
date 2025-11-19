import { getTopics } from "../server/data";

export default function handler(_req: any, res: any) {
  const topics = getTopics();
  res.status(200).json({ topics });
}
