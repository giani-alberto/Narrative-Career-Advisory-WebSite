const switchButtons = document.querySelectorAll('.switch-btn');
    const solutionPanels = document.querySelectorAll('.solutions-panel');

    switchButtons.forEach(button => {
        button.addEventListener('click', () => {
            const target = button.getAttribute('data-tab');

            // Actualizăm butonul activ
            switchButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Afișăm panoul corespunzător
            solutionPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `panel-${target}`) {
                    panel.classList.add('active');
                }
            });
        });
    });