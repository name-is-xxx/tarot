declare namespace API {
  type user = {
    userId: string;
    nickName: string;
    avatar: string | null;
    isActive: boolean;
    roleId: string;
    roleCode: string;
  };

  type tokenResponse = {
    access_token: string;
    user: user;
  };

  type pagination = {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };

  type article = {
    id: string;
    coverPageID?: string | null;
    coverPageUrl?: string | null;
    author: string;
    authorId: string;
    title: string;
    content: string;
    tags?: string[];
    category?: string[];
    createdTime: number;
    lastUpdate: number;
  };

  type file = {
    id: string;
    downloadUrl: string;
    originalName: string;
    fileName: string;
    contentType: string;
    fileSize: number;
    createdTime: string;
  };
}
