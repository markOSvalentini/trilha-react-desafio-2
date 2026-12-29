import styled from "styled-components";

export const ButtonContainer = styled.button`
    flex: 1 0 140px;
    height: 52px;

    background-color: #FAFAFA;
    color: #22272E;
    border: 0;
    border-radius: 26px;

    font: inherit;
    font-weight: 600;
    cursor: pointer;

    &:hover {
        background-color: #CDD9E5;
    }

    &:focus-visible {
        outline: 2px solid #6CB6FF;
        outline-offset: 2px;
    }

    &:disabled {
        opacity: 0.6;
        cursor: wait;
    }

    @media (min-width: 480px) {
        flex-grow: 0;
    }
`
