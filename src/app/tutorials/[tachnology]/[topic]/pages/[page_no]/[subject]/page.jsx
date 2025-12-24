import React from "react";
import Title from "../../../../../../../../public/components/Title";

const TutorialPage = async ({ params }) => {
  const { tachnology, topic, page_no, subject } = await params;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Title>Subject Page</Title>

      <div className="mt-8 bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden">
        <div className="bg-blue-600 p-4">
          <h2 className="text-xl font-bold text-white uppercase tracking-wide">
            Tutorial Details
          </h2>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border-b md:border-b-0 md:border-r pb-4 md:pb-0 border-gray-100">
            <span className="text-sm text-gray-500 uppercase font-semibold">
              Technology
            </span>
            <p className="text-lg font-medium text-gray-800">{tachnology}</p>
          </div>

          <div>
            <span className="text-sm text-gray-500 uppercase font-semibold">
              Subject
            </span>
            <p className="text-lg font-medium text-gray-800">{subject}</p>
          </div>

          <div className="border-b md:border-b-0 md:border-r pb-4 md:pb-0 border-gray-100">
            <span className="text-sm text-gray-500 uppercase font-semibold">
              Topic
            </span>
            <p className="text-lg font-medium text-gray-800">{topic}</p>
          </div>

          <div>
            <span className="text-sm text-gray-500 uppercase font-semibold">
              Page Number
            </span>
            <p className="text-lg font-medium text-gray-800">#{page_no}</p>
          </div>
        </div>
      </div>

      <div className="mt-10 prose lg:prose-xl">
        <p className="text-gray-600">
          Welcome to the <strong>{topic}</strong> tutorial under{" "}
          <strong>{tachnology}</strong>. Currently, you are viewing page{" "}
          <strong>{page_no}</strong> of <strong>{subject}</strong>.
        </p>
      </div>
    </div>
  );
};

export default TutorialPage;
