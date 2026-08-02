import { createSupabaseBrowser } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Program } from "../types/workspace";

const LOCAL_STORAGE_KEY = "code_visualizer_programs_v1";

// Helper for local storage persistence
function getLocalPrograms(): Program[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveLocalPrograms(programs: Program[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(programs));
  } catch {
    // Ignore quota errors
  }
}

export async function fetchUserPrograms(userId?: string): Promise<Program[]> {
  const localList = getLocalPrograms();

  if (!isSupabaseConfigured() || !userId || userId === "guest-dev-id") {
    return localList;
  }

  try {
    const supabase = createSupabaseBrowser();
    const { data, error } = await supabase
      .from("programs")
      .select("*")
      .order("updated_at", { ascending: false });

    if (error) {
      console.warn("Supabase fetch failed, falling back to local programs:", error.message);
      return localList;
    }

    if (data && Array.isArray(data)) {
      const dbPrograms: Program[] = data.map((item) => ({
        id: item.id,
        user_id: item.user_id,
        title: item.title,
        code: item.code,
        language: item.language || "python",
        created_at: item.created_at,
        updated_at: item.updated_at,
      }));
      // Merge with local items if any
      const merged = [...dbPrograms];
      localList.forEach((localItem) => {
        if (!merged.some((m) => m.id === localItem.id)) {
          merged.push(localItem);
        }
      });
      saveLocalPrograms(merged);
      return merged;
    }

    return localList;
  } catch {
    return localList;
  }
}

export async function saveProgram(
  programData: { id?: string; title: string; code: string; userId?: string }
): Promise<Program> {
  const now = new Date().toISOString();
  const newId = programData.id || `prog_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;

  const program: Program = {
    id: newId,
    user_id: programData.userId,
    title: programData.title || "Untitled Python Program",
    code: programData.code,
    language: "python",
    created_at: now,
    updated_at: now,
  };

  // Always save locally first for instant UI response
  const localList = getLocalPrograms();
  const existingIndex = localList.findIndex((p) => p.id === program.id);
  if (existingIndex >= 0) {
    program.created_at = localList[existingIndex].created_at;
    localList[existingIndex] = program;
  } else {
    localList.unshift(program);
  }
  saveLocalPrograms(localList);

  // Sync to Supabase if configured and valid user
  if (isSupabaseConfigured() && programData.userId && programData.userId !== "guest-dev-id") {
    try {
      const supabase = createSupabaseBrowser();
      const payload = {
        id: program.id,
        user_id: programData.userId,
        title: program.title,
        code: program.code,
        language: "python",
        updated_at: now,
      };

      await supabase.from("programs").upsert(payload);
    } catch (e) {
      console.warn("Could not sync program to Supabase DB:", e);
    }
  }

  return program;
}

export async function deleteProgram(id: string, userId?: string): Promise<boolean> {
  const localList = getLocalPrograms();
  const filtered = localList.filter((p) => p.id !== id);
  saveLocalPrograms(filtered);

  if (isSupabaseConfigured() && userId && userId !== "guest-dev-id") {
    try {
      const supabase = createSupabaseBrowser();
      await supabase.from("programs").delete().eq("id", id);
    } catch {
      // Safe ignore
    }
  }

  return true;
}

export async function searchPrograms(query: string, userId?: string): Promise<Program[]> {
  const all = await fetchUserPrograms(userId);
  if (!query.trim()) return all;

  const q = query.toLowerCase().trim();
  return all.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q)
  );
}
