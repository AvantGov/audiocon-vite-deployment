export const makeDateString = {
    month: function (date) {
        return date.toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
        })
    },
    year: function (date) {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
        })
    },
} 
