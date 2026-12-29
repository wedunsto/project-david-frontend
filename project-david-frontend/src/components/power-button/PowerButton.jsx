import { useEffect, useState } from 'react';
import { rebootPi, shutdownPi } from '../../core/services/system/system';
import '../header-button/HeaderButton.css';

const CONFIRM_MS = 4000;

const ACTIONS = {
    reboot: {
        run: rebootPi,
        labels: {
            idle: 'Reboot',
            confirming: 'Confirm?',
            running: 'Rebooting…',
            failed: 'Retry reboot'
        }
    },
    shutdown: {
        run: shutdownPi,
        labels: {
            idle: 'Shut down',
            confirming: 'Confirm?',
            running: 'Shutting down…',
            failed: 'Retry shut down'
        }
    }
};

// Reboots or shuts down the Pi. Needs a second tap so a stray touch can't trigger it
const PowerButton = ({ action }) => {
    const { run, labels } = ACTIONS[action];
    const [status, setStatus] = useState('idle');

    // Go back to normal if the second tap never comes
    useEffect(() => {
        if (status !== 'confirming') return;
        const id = setTimeout(() => setStatus('idle'), CONFIRM_MS);
        return () => clearTimeout(id);
    }, [status]);

    const handleClick = async () => {
        if (status !== 'confirming') {
            setStatus('confirming');
            return;
        }

        setStatus('running');
        try {
            // Keeps the running label until the Pi goes down
            await run();
        } catch (error) {
            console.error(error);
            setStatus('failed');
        }
    };

    return (
        <button
            type="button"
            className={`header-button ${status}`}
            onClick={handleClick}
            disabled={status === 'running'}>
            <span aria-live="polite">{labels[status]}</span>
        </button>
    );
}

export default PowerButton;
