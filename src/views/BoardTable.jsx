import React, { useState } from 'react';

const BoardTable = () => {
  const [posts] = useState([
    { type: '일반', no: 19, title: '###' },
    { type: '일반', no: 18, title: '가 가 가 가' },
    { type: '일반', no: 17, title: 'ㄷㄷㄷㄷㄷ' },
    { type: '일반', no: 16, title: 'ㄷㄷㄷㄷㄷ' },
    { type: '일반', no: 15, title: '####' },
    { type: '일반', no: 14, title: 'ㅁㅁㅁㅁ' },
    { type: '일반', no: 13, title: 'ㅁㅁㅁㅁ' },
    { type: '익명', no: 12, title: '###' },
    { type: 'Q&A', no: 11, title: 'ㅋㅋㅋㅋㅋ' },
    { type: '익명', no: 10, title: 'test' },
  ]);

  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [currentPage, setCurrentPage] = useState(1);
  const categories = ['전체', '일반', 'Q&A', '익명', '자유', '초보'];

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white">
      {/* Header with login/join links */}
      <div className="flex justify-end mb-4 text-sm">
        <span className="text-red-500 mr-2">login</span>
        <span className="text-red-500">join</span>
        <span className="ml-4">total : 19</span>
      </div>

      {/* Table */}
      <div className="border-2 border-gray-300">
        {/* Table Header */}
        <div className="bg-gray-100 border-b border-gray-300 grid grid-cols-12 text-center font-medium py-2">
          <div className="col-span-2 border-r border-gray-300">Type</div>
          <div className="col-span-1 border-r border-gray-300">No</div>
          <div className="col-span-9">Title</div>
        </div>

        {/* Table Body */}
        {posts.map((post, index) => (
          <div 
            key={post.no} 
            className={`grid grid-cols-12 text-center py-2 border-b border-gray-300 hover:bg-gray-50 cursor-pointer ${
              index % 2 === 1 ? 'bg-gray-50' : 'bg-white'
            }`}
          >
            <div className="col-span-2 border-r border-gray-300 text-sm">
              {post.type}
            </div>
            <div className="col-span-1 border-r border-gray-300 text-sm">
              {post.no}
            </div>
            <div className="col-span-9 text-left px-4 text-sm">
              {post.title}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Controls */}
      <div className="flex justify-between items-center mt-4">
        {/* Category Buttons */}
        <div className="flex space-x-1">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1 text-sm border ${
                selectedCategory === category
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search Button */}
        <button className="px-4 py-1 bg-gray-200 text-gray-700 text-sm border border-gray-300 hover:bg-gray-300">
          검색
        </button>
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-4">
        <div className="flex items-center space-x-2">
          <button className="px-2 py-1 text-sm border border-gray-300 hover:bg-gray-100">
            &lt;&lt;
          </button>
          <button className="px-2 py-1 text-sm border border-gray-300 hover:bg-gray-100">
            &lt;
          </button>
          <span className="px-3 py-1 text-sm bg-blue-500 text-white border border-blue-500">
            1
          </span>
          <span className="px-3 py-1 text-sm border border-gray-300 hover:bg-gray-100 cursor-pointer">
            2
          </span>
          <button className="px-2 py-1 text-sm border border-gray-300 hover:bg-gray-100">
            &gt;
          </button>
          <button className="px-2 py-1 text-sm border border-gray-300 hover:bg-gray-100">
            &gt;&gt;
          </button>
        </div>
      </div>
    </div>
  );
};

export default BoardTable;