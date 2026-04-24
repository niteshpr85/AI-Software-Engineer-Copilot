import faiss
import numpy as np


class Memory:
    def __init__(self):
        # Dimension for embeddings (random for now)
        self.dimension = 384

        # FAISS index
        self.index = faiss.IndexFlatL2(self.dimension)

        # Store original texts
        self.texts = []

    # 🔧 Temporary embedding (no API, local)
    def get_embedding(self, text):
        """
        Generate a simple embedding using hashing.
        This avoids external APIs and works with Ollama.
        """
        vector = np.zeros(self.dimension)

        for i, char in enumerate(text):
            vector[i % self.dimension] += ord(char)

        # Normalize
        norm = np.linalg.norm(vector)
        if norm != 0:
            vector = vector / norm

        return vector.astype("float32")

    # ➕ Add memory
    def add(self, text):
        emb = self.get_embedding(text)
        self.index.add(np.array([emb]))
        self.texts.append(text)

    # 🔍 Search memory
    def search(self, query, k=3):
        if len(self.texts) == 0:
            return []

        emb = self.get_embedding(query)

        D, I = self.index.search(np.array([emb]), k)

        results = []
        for i in I[0]:
            if i < len(self.texts):
                results.append(self.texts[i])

        return results


# ✅ Global memory instance
memory = Memory()