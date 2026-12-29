import styled from "styled-components";

export const InputContainer = styled.div`
    flex: 1 1 280px;
    height: 52px;

    border: 1px solid #768390;
    border-radius: 26px;

    &:focus-within {
        border-color: #FAFAFA;
        box-shadow: 0 0 0 1px #FAFAFA;
    }

    input {
        width: 100%;
        height: 100%;
        padding: 0 20px;
        background: transparent;
        border: 0;
        border-radius: inherit;
        outline: none;
        color: #FFFFFF;
        font: inherit;
        font-size: 18px;
    }
`
