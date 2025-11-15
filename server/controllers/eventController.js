import supabase from "../utils/supabaseClient.js";

// Get all events
export const getAllEvents = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("date", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error("Error fetching events:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// Create new event
export const createEvent = async (req, res) => {
  try {
    const { title, content, date, image_url, posted_by } = req.body;

    const { data, error } = await supabase
      .from("events")
      .insert([
        {
          title,
          content,
          date,
          image_url,
          posted_by,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ])
      .select();

    if (error) throw error;

    res.status(201).json({
      message: "Event created successfully!",
      event: data[0],
    });
  } catch (error) {
    console.error("Error creating event:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// Update event
export const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, date, image_url, posted_by } = req.body;

    const { data, error } = await supabase
      .from("events")
      .update({
        title,
        content,
        date,
        image_url,
        posted_by,
        updated_at: new Date(),
      })
      .eq("id", id)
      .select();

    if (error) throw error;

    res.json({
      message: "Event updated successfully!",
      event: data[0],
    });
  } catch (error) {
    console.error("Error updating event:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// Delete event
export const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = await supabase.from("events").delete().eq("id", id);

    if (error) throw error;

    res.json({ message: "Event deleted successfully!" });
  } catch (error) {
    console.error("Error deleting event:", error.message);
    res.status(400).json({ message: error.message });
  }
};