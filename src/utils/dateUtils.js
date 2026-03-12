export const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    if (hour < 21) return 'Good Evening';
    return 'Good Night';
};

export const isNewDay = (lastDate) => {
    if (!lastDate) return true;
    const last = new Date(lastDate).toDateString();
    const today = new Date().toDateString();
    return last !== today;
};

export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};