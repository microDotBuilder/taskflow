import type { User } from "@supabase/supabase-js";
import { superbaseClient } from "./misc";

export async function fetchTasks(user: User) {
  if (!user) {
    return {
      error: "User not found",
      data: null,
    };
  }
  const { data, error } = await superbaseClient
    .from("todos")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  console.log(`data : ${data}`);
  console.log(`error : ${error}`);
  if (error) {
    return {
      error: error,
      data: null,
    };
  }

  return {
    error: null,
    data: data,
  };
}
