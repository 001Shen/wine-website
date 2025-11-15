import supabase from '../utils/supabaseClient.js';

export const submitContact = async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const { data, error } = await supabase
      .from('contacts')
      .insert([
        { 
          name, 
          email, 
          message,
          created_at: new Date().toISOString()
        }
      ])
      .select();

    if (error) {
      console.error('Contact submission error:', error);
      return res.status(500).json({ 
        message: 'Failed to submit contact form',
        error: error.message 
      });
    }

    res.status(201).json({
      message: 'Contact form submitted successfully',
      data: data[0]
    });
  } catch (err) {
    console.error('Contact controller error:', err);
    res.status(500).json({ 
      message: 'Server error',
      error: err.message 
    });
  }
};