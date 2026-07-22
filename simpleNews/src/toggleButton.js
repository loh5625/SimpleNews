export function configHideShowButton(commentElement) {
    const userDiv = commentElement.querySelector('.user');
    if (!userDiv) return;
    
    const repliesContainer = userDiv.querySelector('.replies');
    const closeButton = userDiv.querySelector('.close');
    const openButton = userDiv.querySelector('.open');

    console.log('configHideShowButton', { 
        repliesContainer, 
        closeButton, 
        openButton,
        repliesCount: repliesContainer ? repliesContainer.children.length : 0
    });

    if (!repliesContainer || (!closeButton && !openButton)) return;

    const hasReplies = repliesContainer.children.length > 0;

    if (hasReplies) {
        repliesContainer.style.display = 'block';  
        if (openButton) openButton.style.display = 'none'; 
        if (closeButton) closeButton.style.display = 'block';  
    } else {
        repliesContainer.style.display = 'none'; 
        if (openButton) openButton.style.display = 'none';
        if (closeButton) closeButton.style.display = 'none';
    }

    if (openButton) {
        openButton.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            repliesContainer.style.display = 'block';
            openButton.style.display = 'none';
            if (closeButton) closeButton.style.display = 'block';
        };
    }

    if (closeButton) {
        closeButton.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            repliesContainer.style.display = 'none';
            if (openButton) openButton.style.display = 'block';
            closeButton.style.display = 'none';
        };
    }
}