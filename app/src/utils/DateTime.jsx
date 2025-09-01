// src/utils/DateTimeLabel.jsx
import React, { useEffect, useState } from "react";

const DateTimeLabel = ({ isMilitary }) => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        updateDateTime();
    }, []);

    const updateDateTime = () => {
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);
    };

    const formatTime = () => {
        let hours = time.getHours();
        let minutes = time.getMinutes();
        let seconds = time.getSeconds();
        const ampOrPm = hours >= 12 ? 'PM' : 'AM';
        hours %= 12;
        hours = hours || 12;
        minutes = minutes < 10 ? `0${minutes}` : minutes;
        seconds = seconds < 10 ? `0${seconds}` : seconds;
        return `${hours}:${minutes}:${seconds} ${ampOrPm}`;
    };

    const formatTimeMilitary = () => {
        return `${time.getHours()}:${time.getMinutes()}:${time.getSeconds()}`;
    };

    const formatDate = () => {
        return `${time.getDate()}/${time.getMonth() + 1}/${time.getFullYear()}`;
    };

    return (
        <React.Fragment>
            {formatDate()} on {isMilitary ? formatTimeMilitary() : formatTime()}
        </React.Fragment>
    );
};

export default DateTimeLabel;
