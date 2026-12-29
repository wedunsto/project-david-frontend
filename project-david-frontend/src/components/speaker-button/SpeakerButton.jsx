import { useState } from 'react';
import { connectAudio } from '../../core/services/audio/audio';
import '../header-button/HeaderButton.css';

const LABELS = {
    idle: 'Speaker',
    connecting: 'Connecting…',
    failed: 'Retry speaker'
};

// Connects the Pi to the JBL speaker
const SpeakerButton = () => {
    const [status, setStatus] = useState('idle');

    const connect = async () => {
        setStatus('connecting');
        try {
            await connectAudio('jbl');
            setStatus('idle');
        } catch (error) {
            console.error(error);
            setStatus('failed');
        }
    };

    return (
        <button
            type="button"
            className={`header-button ${status}`}
            onClick={connect}
            disabled={status === 'connecting'}>
            <span aria-live="polite">{LABELS[status]}</span>
        </button>
    );
}

export default SpeakerButton;
