import styled from "styled-components";

export const Container = styled.main`
    width: 100%;
    max-width: 640px;
    margin: 0 auto;
    padding: 48px 16px;

    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;

    text-align: center;
`

export const Form = styled.form`
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 16px;
`

export const Message = styled.p`
    min-height: 24px;
    color: #FF7B72;
`

export const Empty = styled.p`
    color: #ADBAC7;
`

export const List = styled.ul`
    width: 100%;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 16px;
    text-align: left;
`
