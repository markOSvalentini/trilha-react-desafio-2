import styled from "styled-components";

export const ItemContainer = styled.li`
    padding: 20px;
    background: #2D333B;
    border: 1px solid #444C56;
    border-radius: 16px;
    overflow-wrap: anywhere;

    display: flex;
    flex-direction: column;
    gap: 12px;

    header {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    header img {
        border-radius: 50%;
    }

    h2 {
        font-size: 22px;
    }

    p {
        color: #ADBAC7;
    }

    span {
        margin-right: 16px;
    }

    footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    a {
        color: #6CB6FF;
    }

    button {
        background: transparent;
        border: 1px solid #FF7B72;
        border-radius: 16px;
        padding: 4px 14px;
        color: #FF7B72;
        font: inherit;
        cursor: pointer;
    }

    button:hover {
        background: #FF7B7220;
    }
`
