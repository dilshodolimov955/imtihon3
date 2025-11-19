export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateJobListing = (job) => {
  const { title, description, companyId, location, employmentType } = job;
  
  if (!title || !description || !companyId || !location || !employmentType) {
    return { valid: false, message: 'title, description, companyId, location, and employmentType are required' };
  }
  
  if (!['full_time', 'part_time', 'contract', 'temporary', 'internship'].includes(employmentType)) {
    return { valid: false, message: 'Invalid employmentType' };
  }
  
  return { valid: true };
};

export const validateCompany = (company) => {
  const { name, description, location } = company;
  
  if (!name || !description || !location) {
    return { valid: false, message: 'name, description, and location are required' };
  }
  
  return { valid: true };
};

export const validateApplication = (application) => {
  const { jobId, resumeUrl } = application;
  
  if (!jobId || !resumeUrl) {
    return { valid: false, message: 'jobId and resumeUrl are required' };
  }
  
  return { valid: true };
};

export const validateReview = (review) => {
  const { companyId, rating } = review;
  
  if (!companyId || !rating) {
    return { valid: false, message: 'companyId and rating are required' };
  }
  
  if (rating < 1 || rating > 5) {
    return { valid: false, message: 'Rating must be between 1 and 5' };
  }
  
  return { valid: true };
};
