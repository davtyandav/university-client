import React from 'react';
import Tabs from "../common/Tabs";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/payment/StageTabs.css";

// mark of the payment status on a tab
const MARKS = {paid: '✓', soon: '⚠', overdue: '✖'};

const StageTabs = ({stages, activeStage, onSelect}) => {
    const {t} = useTranslation();

    const items = stages.map(({number, status}) => ({
        key: number,
        label: (
            <>
                {t('payments.stageN', {stage: number})}
                {MARKS[status] && (
                    <span className={`stage-mark stage-mark--${status}`} aria-hidden="true">{MARKS[status]}</span>
                )}
            </>
        )
    }));

    return <Tabs items={items} activeKey={activeStage} onSelect={onSelect} className="stage-tabs"/>;
};

export default StageTabs;
