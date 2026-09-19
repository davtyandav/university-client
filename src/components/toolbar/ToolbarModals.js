import React from 'react';
import Modal from "../common/Modal";
import LessonDescriptionModal from "../lessonDescriptor/LessonDescriptionModal";
import GenerateLessonModal from "../lessonDescriptor/GenerateLessonModal";
import AttacheStudentInLessonModal from "../lessonDescriptor/AttacheStudentInLessonModal";
import DetachStudentFromLessonModal from "../lessonDescriptor/DetachStudentFromLessonModal";
import CourseCreateModal from "../lessonDescriptor/CourseCreateModal";

// Dialog that needs a selected course
const CourseDialog = ({isOpen, content: Content, descriptorId, onClose, ...props}) => (
    <Modal isOpen={isOpen} onClose={onClose}>
        {descriptorId && <Content descriptorId={descriptorId} onClose={onClose} {...props}/>}
    </Modal>
);

// The dialogs of the toolbar. openModal: 'course' | 'descriptor' | 'generate' | 'attach' | 'detach' | null
const ToolbarModals = ({openModal, descriptorId, onClose, onRefresh}) => {
    const courseDialog = {descriptorId, onClose};

    return (
        <>
            <Modal isOpen={openModal === 'course'} onClose={onClose}>
                <CourseCreateModal onClose={onClose} onRefresh={onRefresh}/>
            </Modal>

            <Modal isOpen={openModal === 'descriptor'} onClose={onClose} width="500px">
                <LessonDescriptionModal
                    onClose={() => {
                        onClose();
                        onRefresh?.();
                    }}
                />
            </Modal>

            <CourseDialog {...courseDialog} isOpen={openModal === 'generate'} content={GenerateLessonModal}/>
            <CourseDialog {...courseDialog} isOpen={openModal === 'attach'} content={AttacheStudentInLessonModal}/>
            <CourseDialog {...courseDialog} isOpen={openModal === 'detach'} content={DetachStudentFromLessonModal}
                          onDetached={onRefresh}/>
        </>
    );
};

export default ToolbarModals;
